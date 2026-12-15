/*
    pointer.js was created by OwL for use on websites,
     and can be found at https://seattleowl.com/pointer.
*/
(() => {
  interface PointerOptions {
    pointerColor?: string;
    ringSize?: number;
    ringClickSize?: number;
  }

  const pointer = document.createElement('div');
  pointer.id = 'pointer-dot';
  const ring = document.createElement('div');
  ring.id = 'pointer-ring';
  document.body.insertBefore(pointer, document.body.children[0] || null);
  document.body.insertBefore(ring, document.body.children[0] || null);

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let mouseDown = false;

  const init_pointer = (options: PointerOptions = {}): void => {
    window.onmousemove = (mouse: MouseEvent) => {
      mouseX = mouse.clientX;
      mouseY = mouse.clientY;
    };

    window.onmousedown = () => {
      mouseDown = true;
    };

    window.onmouseup = () => {
      mouseDown = false;
    };

    const trace = (a: number, b: number, n: number): number => (1 - n) * a + n * b;
    (window as any).trace = trace;

    const getOption = <K extends keyof PointerOptions>(option: K): NonNullable<PointerOptions[K]> => {
      const defaultObj: Required<PointerOptions> = {
        pointerColor: '#750c7e',
        ringSize: 15,
        ringClickSize: (options.ringSize ?? 15) - 5
      };
      const value = options[option];
      return (value === undefined ? defaultObj[option] : value) as NonNullable<PointerOptions[K]>;
    };

    const render = (): void => {
      ringX = trace(ringX, mouseX, 0.2);
      ringY = trace(ringY, mouseY, 0.2);

      const pointerColor = getOption('pointerColor');
      if (document.querySelector('.p-action-click:hover')) {
        pointer.style.borderColor = pointerColor;
      } else {
        pointer.style.borderColor = 'white';
      }
      ring.style.borderColor = pointerColor;

      const size = mouseDown ? getOption('ringClickSize') : getOption('ringSize');
      ring.style.padding = size + 'px';

      pointer.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      ring.style.transform = `translate(${ringX - size}px, ${ringY - size}px)`;

      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  };

  (window as any).init_pointer = init_pointer;
})();
