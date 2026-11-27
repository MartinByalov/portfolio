import java.util.List;
import java.util.ArrayList;
// Представя резервация с начален и краен ден
class Reservation{

    int startDay;
    int endDay;

    public Reservation(int startDay, int endDay){

        this.startDay = startDay;
        this.endDay = endDay;

    }

    @Override
    public String toString() {
        return "[" + startDay + ", " + endDay + "]";
    }
}

// Управлява резервациите за хотелска стая
class HotelRoom {

    private List<Reservation> reservations;

    public HotelRoom() {

        this.reservations = new ArrayList<>();

    }

    // Проверява дали интервалът [P, Q] е свободен без припокриване
    public boolean isFree(int P, int Q) {

        for (Reservation res : reservations) {

            if (!(P >= res.endDay || Q <= res.startDay)) {

                return false;
            }
        }
        return true;
    }

    // Създава резервация, ако периодът е свободен
    public boolean makeReservation(int P, int Q) {

        if (isFree(P, Q)) {

            reservations.add(new Reservation(P, Q));
            return true;
        }
        return false;
    }

    // Премахва съществуваща резервация за период [P, Q]
    public boolean removeReservation(int P, int Q) {

        for (Reservation res : reservations) {

            if (res.startDay == P && res.endDay == Q) {

                reservations.remove(res);
                return true;
            }
        }
        return false;
    }

    // Отпечатва всички активни резервации
    public void outputReservations(){

        if(reservations.isEmpty()){

            System.out.println("Няма резервации.");

        } else{

            for(Reservation res : reservations){

                System.out.println(res);

            }
        }

    }
}