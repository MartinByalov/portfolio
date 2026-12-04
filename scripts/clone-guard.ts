// Global clone and postMessage safety guard
// A classic script (index.html loads it without type="module"), so it has no import or export.

interface Window {
  __cloneGuardInstalled?: boolean;
}

(function() {
  if (typeof window !== 'undefined') {
    if (window.__cloneGuardInstalled) return;
    window.__cloneGuardInstalled = true;
  }

  function isNode(val: any) {
    return typeof Node === 'function' ? val instanceof Node : (val && typeof val === 'object' && val.nodeType);
  }

  function sanitizeCloneable(val: any, seen = new WeakSet()): any {
    if (val === null || typeof val !== 'object') return val;
    if (isNode(val)) {
      return {
        nodeName: val.nodeName || '',
        tagName: val.tagName || '',
        id: val.id || '',
        className: val.className || '',
        href: val.href || '',
        rel: val.rel || '',
        type: val.type || ''
      };
    }
    if (val instanceof Error) {
      return { name: val.name, message: val.message, stack: val.stack };
    }
    if (seen.has(val)) return null;
    seen.add(val);

    if (Array.isArray(val)) {
      return val.map(item => sanitizeCloneable(item, seen));
    }
    const clean: Record<string, any> = {};
    for (const key of Object.keys(val)) {
      try {
        clean[key] = sanitizeCloneable(val[key], seen);
      } catch {}
    }
    return clean;
  }

  // 1. Guard Window.prototype.postMessage
  if (typeof Window !== 'undefined' && Window.prototype && Window.prototype.postMessage) {
    const origWindowPost: any = Window.prototype.postMessage;
    Window.prototype.postMessage = function(message, ...args) {
      try {
        return origWindowPost.call(this, message, ...args);
      } catch (err: any) {
        if (err && (err.name === 'DataCloneError' || String(err).includes('could not be cloned'))) {
          try {
            return origWindowPost.call(this, sanitizeCloneable(message), ...args);
          } catch (e2) {
            console.warn('Suppressed DataCloneError in postMessage:', err);
            return;
          }
        }
        // Suppress other postMessage runtime errors in iframe sandboxes
        console.warn('Suppressed postMessage error:', err);
        return;
      }
    };
  }

  // 2. Guard Worker.prototype.postMessage
  if (typeof Worker !== 'undefined' && Worker.prototype && Worker.prototype.postMessage) {
    const origWorkerPost: any = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function(message, ...args) {
      try {
        return origWorkerPost.call(this, message, ...args);
      } catch (err: any) {
        if (err && (err.name === 'DataCloneError' || String(err).includes('could not be cloned'))) {
          try {
            return origWorkerPost.call(this, sanitizeCloneable(message), ...args);
          } catch (e2) {
            console.warn('Suppressed Worker DataCloneError in postMessage:', err);
            return;
          }
        }
        console.warn('Suppressed Worker postMessage error:', err);
        return;
      }
    };
  }

  // 3. Guard MessagePort.prototype.postMessage
  if (typeof MessagePort !== 'undefined' && MessagePort.prototype && MessagePort.prototype.postMessage) {
    const origPortPost: any = MessagePort.prototype.postMessage;
    MessagePort.prototype.postMessage = function(message, ...args) {
      try {
        return origPortPost.call(this, message, ...args);
      } catch (err: any) {
        if (err && (err.name === 'DataCloneError' || String(err).includes('could not be cloned'))) {
          try {
            return origPortPost.call(this, sanitizeCloneable(message), ...args);
          } catch (e2) {
            console.warn('Suppressed MessagePort DataCloneError in postMessage:', err);
            return;
          }
        }
        console.warn('Suppressed MessagePort postMessage error:', err);
        return;
      }
    };
  }

  // 4. Guard structuredClone
  if (typeof window !== 'undefined' && typeof window.structuredClone === 'function') {
    const origStructuredClone = window.structuredClone;
    window.structuredClone = function(val, ...args) {
      try {
        return origStructuredClone.call(this, val, ...args);
      } catch (err: any) {
        if (err && (err.name === 'DataCloneError' || String(err).includes('could not be cloned'))) {
          return sanitizeCloneable(val);
        }
        return sanitizeCloneable(val);
      }
    };
  }

  // 5. Global error suppression for DataCloneError, resource load errors, and third-party script/widget noise
  if (typeof window !== 'undefined') {
    window.addEventListener('error', function(event) {
      if (!event) return;

      // Check if this is an element resource load error (e.g. <img>, <link>, <script>, <audio>, <video>)
      if (event.target && event.target !== window && (typeof HTMLElement !== 'undefined' && event.target instanceof HTMLElement || (event.target as any).nodeType || (event.target as any).tagName)) {
        if (typeof window.__portfolioMediaFallback === 'function' && ((event.target as any).dataset?.fallbackLocal || (event.target as any).dataset?.mediaSrc)) {
          window.__portfolioMediaFallback(event.target as any);
        }
        event.stopPropagation();
        event.stopImmediatePropagation();
        return;
      }

      // Check for DataCloneError
      if (event.error && (event.error.name === 'DataCloneError' || String(event.error).includes('could not be cloned'))) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return true;
      }

      // Suppress cross-origin Script error, third-party widget errors (UserWay), and empty / event-like error objects
      const isScriptError = event.message === 'Script error.' || (!event.filename && !event.lineno);
      const isThirdParty = (event.filename && (event.filename.includes('userway') || event.filename.includes('widget'))) ||
                           (event.message && (event.message.includes('userway') || event.message.includes('UserWay')));
      const isEmptyOrEvent = !event.error ||
                             (typeof event.error === 'object' && !event.error.message && !event.error.stack) ||
                             (typeof Event !== 'undefined' && event.error instanceof Event) ||
                             (event.isTrusted && !event.error);

      if (isScriptError || isThirdParty || isEmptyOrEvent) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return true;
      }
    }, true);

    window.addEventListener('unhandledrejection', function(event) {
      if (!event || !event.reason) {
        if (event) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
        }
        return;
      }
      if (event.reason && (event.reason.name === 'DataCloneError' || String(event.reason).includes('could not be cloned'))) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return;
      }
      if ((typeof Event !== 'undefined' && event.reason instanceof Event) || (typeof event.reason === 'object' && event.reason.isTrusted && !event.reason.message)) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return;
      }
      const reasonStr = String(event.reason || '');
      const isThirdParty = reasonStr.includes('userway') || (event.reason && String(event.reason.stack || '').includes('userway'));
      const isEmpty = !event.reason || (typeof event.reason === 'object' && Object.keys(event.reason).length === 0 && !event.reason.message);
      if (isThirdParty || isEmpty) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      }
    }, true);
  }

  // 6. Sanitize unsupported iframe allow="clipboard-write" (UserWay in Firefox) and stray file:// URLs on http(s) origins
  function sanitizeAllowAttr(val: any) {
    if (typeof val !== 'string' || !val.includes('clipboard-write')) return val;
    return val
      .split(';')
      .map(part => part.replace(/\bclipboard-write\b(\s+[^;]*)?/gi, '').trim())
      .filter(Boolean)
      .join('; ');
  }

  function isDisallowedFileUrl(val: any) {
    if (typeof val !== 'string') return false;
    if (typeof location !== 'undefined' && location.protocol === 'file:') return false;
    return /^\s*file:/i.test(val);
  }

  function sanitizeCssString(css: any) {
    if (typeof css !== 'string') return css;
    if (typeof location !== 'undefined' && location.protocol === 'file:') return css;
    if (!/file:\s*\/\//i.test(css)) return css;
    return css.replace(/url\(\s*(['"]?)\s*file:\/\/[^)'"]*\1\s*\)/gi, 'url("data:,")');
  }

  function sanitizeHtmlString(html: string) {
    if (typeof html !== 'string') return html;
    let out = html;
    if (out.includes('clipboard-write')) {
      out = out.replace(/(<iframe\b[^>]*?)\s+\ballow\s*=\s*(["'])([^"']*?)\2/gi, function(_, pre, quote, val) {
        const cleaned = sanitizeAllowAttr(val);
        return cleaned ? (pre + ' allow=' + quote + cleaned + quote) : pre;
      });
    }
    if (typeof location !== 'undefined' && location.protocol !== 'file:' && /file:\s*\/\//i.test(out)) {
      out = out.replace(/\b(href|src|action|data|poster|formaction)\s*=\s*(["'])\s*file:\/\/[^"']*\2/gi, '$1=$2#$2');
      out = sanitizeCssString(out);
    }
    return out;
  }

  const origSetAttr = (typeof Element !== 'undefined' && Element.prototype) ? Element.prototype.setAttribute : null;
  const origRemoveAttr = (typeof Element !== 'undefined' && Element.prototype) ? Element.prototype.removeAttribute : null;

  function sanitizeDomTree(node: any) {
    if (!node || typeof node !== 'object') return;
    if (node.nodeType === 1 && origSetAttr && origRemoveAttr) {
      const tag = String(node.tagName || '').toUpperCase();
      if (tag === 'IFRAME' && typeof node.getAttribute === 'function') {
        const allowVal = node.getAttribute('allow');
        if (allowVal && allowVal.includes('clipboard-write')) {
          const cleaned = sanitizeAllowAttr(allowVal);
          if (cleaned) origSetAttr.call(node, 'allow', cleaned);
          else origRemoveAttr.call(node, 'allow');
        }
      }
      if (typeof node.getAttribute === 'function') {
        for (const attr of ['src', 'href', 'data', 'action', 'poster']) {
          const v = node.getAttribute(attr);
          if (v && isDisallowedFileUrl(v)) {
            origRemoveAttr.call(node, attr);
          }
        }
      }
      if (tag === 'STYLE' && typeof node.textContent === 'string' && /file:\s*\/\//i.test(node.textContent)) {
        node.textContent = sanitizeCssString(node.textContent);
      }
    }
    if (typeof node.querySelectorAll === 'function' && origSetAttr && origRemoveAttr) {
      const iframes = node.querySelectorAll('iframe[allow*="clipboard-write"]');
      for (let i = 0; i < iframes.length; i++) {
        const f = iframes[i];
        const allowVal = f.getAttribute('allow');
        const cleaned = sanitizeAllowAttr(allowVal || '');
        if (cleaned) origSetAttr.call(f, 'allow', cleaned);
        else origRemoveAttr.call(f, 'allow');
      }
      if (typeof location !== 'undefined' && location.protocol !== 'file:') {
        const fileNodes = node.querySelectorAll('[src^="file:"], [href^="file:"], [data^="file:"], [action^="file:"]');
        for (let i = 0; i < fileNodes.length; i++) {
          const el = fileNodes[i];
          for (const attr of ['src', 'href', 'data', 'action']) {
            if (isDisallowedFileUrl(el.getAttribute(attr) || '')) {
              origRemoveAttr.call(el, attr);
            }
          }
        }
      }
    }
  }

  if (typeof Element !== 'undefined' && Element.prototype) {
    if (origSetAttr) {
      Element.prototype.setAttribute = function(name, value) {
        const lower = String(name || '').toLowerCase();
        if (lower === 'allow' && typeof value === 'string' && value.includes('clipboard-write')) {
          const cleaned = sanitizeAllowAttr(value);
          if (!cleaned) {
            if (origRemoveAttr) origRemoveAttr.call(this, 'allow');
            return;
          }
          return origSetAttr.call(this, name, cleaned);
        }
        if ((lower === 'src' || lower === 'href' || lower === 'data' || lower === 'action' || lower === 'poster') && isDisallowedFileUrl(String(value || ''))) {
          return;
        }
        return origSetAttr.call(this, name, value);
      };
    }

    const origSetAttrNS = Element.prototype.setAttributeNS;
    if (origSetAttrNS) {
      Element.prototype.setAttributeNS = function(ns, name, value) {
        const lower = String(name || '').toLowerCase();
        if (lower === 'allow' && typeof value === 'string' && value.includes('clipboard-write')) {
          const cleaned = sanitizeAllowAttr(value);
          if (!cleaned) {
            if (origRemoveAttr) origRemoveAttr.call(this, 'allow');
            return;
          }
          return origSetAttrNS.call(this, ns, name, cleaned);
        }
        if ((lower === 'src' || lower === 'href' || lower === 'data' || lower === 'action' || lower === 'poster') && isDisallowedFileUrl(String(value || ''))) {
          return;
        }
        return origSetAttrNS.call(this, ns, name, value);
      };
    }

    const innerHtmlDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if (innerHtmlDesc && innerHtmlDesc.set) {
      Object.defineProperty(Element.prototype, 'innerHTML', {
        configurable: true,
        enumerable: innerHtmlDesc.enumerable,
        get: innerHtmlDesc.get,
        set: function(val) {
          return innerHtmlDesc.set!.call(this, sanitizeHtmlString(val));
        }
      });
    }

    const origInsertAdj = Element.prototype.insertAdjacentHTML;
    if (origInsertAdj) {
      Element.prototype.insertAdjacentHTML = function(position, text) {
        return origInsertAdj.call(this, position, sanitizeHtmlString(text));
      };
    }
  }

  if (typeof ShadowRoot !== 'undefined' && ShadowRoot.prototype) {
    const shadowInnerDesc = Object.getOwnPropertyDescriptor(ShadowRoot.prototype, 'innerHTML');
    if (shadowInnerDesc && shadowInnerDesc.set) {
      Object.defineProperty(ShadowRoot.prototype, 'innerHTML', {
        configurable: true,
        enumerable: shadowInnerDesc.enumerable,
        get: shadowInnerDesc.get,
        set: function(val) {
          return shadowInnerDesc.set!.call(this, sanitizeHtmlString(val));
        }
      });
    }
  }

  if (typeof Range !== 'undefined' && Range.prototype && Range.prototype.createContextualFragment) {
    const origCreateFrag = Range.prototype.createContextualFragment;
    Range.prototype.createContextualFragment = function(tagString) {
      return origCreateFrag.call(this, sanitizeHtmlString(tagString));
    };
  }

  if (typeof DOMParser !== 'undefined' && DOMParser.prototype && DOMParser.prototype.parseFromString) {
    const origParse = DOMParser.prototype.parseFromString;
    DOMParser.prototype.parseFromString = function(str, type) {
      return origParse.call(this, sanitizeHtmlString(str), type);
    };
  }

  if (typeof CSSStyleSheet !== 'undefined' && CSSStyleSheet.prototype && CSSStyleSheet.prototype.insertRule) {
    const origInsertRule = CSSStyleSheet.prototype.insertRule;
    CSSStyleSheet.prototype.insertRule = function(rule, index) {
      return origInsertRule.call(this, sanitizeCssString(rule), index);
    };
  }

  if (typeof Node !== 'undefined' && Node.prototype) {
    const origAppendChild = Node.prototype.appendChild;
    if (origAppendChild) {
      Node.prototype.appendChild = function<T extends Node>(child: T): T {
        sanitizeDomTree(child);
        return origAppendChild.call(this, child) as T;
      };
    }
    const origInsertBefore = Node.prototype.insertBefore;
    if (origInsertBefore) {
      Node.prototype.insertBefore = function<T extends Node>(newNode: T, referenceNode: Node | null): T {
        sanitizeDomTree(newNode);
        return origInsertBefore.call(this, newNode, referenceNode) as T;
      };
    }
  }

  if (typeof HTMLIFrameElement !== 'undefined' && HTMLIFrameElement.prototype) {
    const allowDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'allow');
    if (allowDesc && allowDesc.set) {
      Object.defineProperty(HTMLIFrameElement.prototype, 'allow', {
        configurable: true,
        enumerable: allowDesc.enumerable,
        get: allowDesc.get,
        set: function(val) {
          const cleaned = sanitizeAllowAttr(String(val || ''));
          if (!cleaned) {
            if (origRemoveAttr) origRemoveAttr.call(this, 'allow');
            return;
          }
          return allowDesc.set!.call(this, cleaned);
        }
      });
    }
  }

  const urlPropTargets: [any, string][] = [
    [typeof HTMLAnchorElement !== 'undefined' ? HTMLAnchorElement.prototype : null, 'href'],
    [typeof HTMLImageElement !== 'undefined' ? HTMLImageElement.prototype : null, 'src'],
    [typeof HTMLIFrameElement !== 'undefined' ? HTMLIFrameElement.prototype : null, 'src'],
    [typeof HTMLLinkElement !== 'undefined' ? HTMLLinkElement.prototype : null, 'href'],
    [typeof HTMLScriptElement !== 'undefined' ? HTMLScriptElement.prototype : null, 'src'],
    [typeof HTMLMediaElement !== 'undefined' ? HTMLMediaElement.prototype : null, 'src'],
    [typeof HTMLSourceElement !== 'undefined' ? HTMLSourceElement.prototype : null, 'src'],
    [typeof HTMLObjectElement !== 'undefined' ? HTMLObjectElement.prototype : null, 'data'],
    [typeof HTMLEmbedElement !== 'undefined' ? HTMLEmbedElement.prototype : null, 'src']
  ];
  for (const [proto, prop] of urlPropTargets) {
    if (!proto) continue;
    const desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (desc && desc.set) {
      Object.defineProperty(proto, prop, {
        configurable: true,
        enumerable: desc.enumerable,
        get: desc.get,
        set: function(val) {
          if (isDisallowedFileUrl(String(val || ''))) return;
          return desc.set!.call(this, val);
        }
      });
    }
  }

  if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
    const origFetch = window.fetch;
    window.fetch = function(input, init) {
      const urlStr = typeof input === 'string' ? input : (input && typeof (input as any).url === 'string' ? (input as any).url : '');
      if (isDisallowedFileUrl(urlStr)) {
        return Promise.resolve(new Response('', { status: 204, statusText: 'Blocked file URL' }));
      }
      return origFetch.call(this, input, init);
    };
  }

  if (typeof XMLHttpRequest !== 'undefined' && XMLHttpRequest.prototype && XMLHttpRequest.prototype.open) {
    const origXhrOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method: string, url: string | URL, ...rest: any[]) {
      if (isDisallowedFileUrl(String(url || ''))) {
        return (origXhrOpen as any).call(this, method, 'data:,', ...rest);
      }
      return (origXhrOpen as any).call(this, method, url, ...rest);
    };
  }
})();
