<!-- JAVASCRIPT -->

    
        const bookingForm = document.getElementById("bookingForm");

        const dateInput = document.getElementById("date");

        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localToday;


        bookingForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("name").value;

            const date = dateInput.value;

            const time = document.getElementById("time").value;

            const guests = document.getElementById("guests").value;

            const message = document.getElementById("bookingMessage");

            message.innerHTML =
                "Thank you, " + name + "! Your reservation request for " +
                date + " at " + time + " for " + guests +
                " has been received.";

            message.style.display = "block";

            bookingForm.reset();

            dateInput.min = localToday;

        });

   


<!-- JAVASCRIPT -->
    
        const contactForm = document.getElementById("contactForm");
        const contactMessage = document.getElementById("contactMessage");

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            contactMessage.textContent =
                "Thank you! Your message has been received.";

            contactMessage.style.color = "#4b3023";

            contactForm.reset();

        });
    
