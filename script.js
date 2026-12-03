
/* ==========================================
   ABUJAHOMEFIX
   Customer Booking System
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("AbujaHomeFix website is ready.");

    const bookingForm = document.getElementById("bookingForm");

    const serviceDate = document.getElementById("serviceDate");


    // Set today's date as the earliest booking date
    if (serviceDate) {

        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        serviceDate.min = localDate;

    }


    // Handle customer booking submission
    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();


            // Collect customer information
            const name = document
                .getElementById("customerName")
                .value.trim();

            const phone = document
                .getElementById("customerPhone")
                .value.trim();

            const service = document
                .getElementById("serviceType")
                .value;

            const address = document
                .getElementById("customerAddress")
                .value.trim();

            const date = document
                .getElementById("serviceDate")
                .value;

            const description = document
                .getElementById("problemDescription")
                .value.trim();


            // Check that all fields are completed
            if (
                !name ||
                !phone ||
                !service ||
                !address ||
                !date ||
                !description
            ) {

                alert("Please complete all booking fields.");

                return;

            }


            // AbujaHomeFix WhatsApp business number
            const businessNumber = "2348143376759";


            // Prepare booking message
            const message =
                "NEW ABUJAHOMEFIX BOOKING\n\n" +

                "Customer Name: " + name + "\n" +

                "Customer Phone: " + phone + "\n" +

                "Service Required: " + service + "\n" +

                "Address: " + address + "\n" +

                "Preferred Service Date: " + date + "\n" +

                "Problem Description: " + description + "\n\n" +

                "Booking submitted through AbujaHomeFix website.";


            // Create WhatsApp link
            const whatsappURL =
                "https://wa.me/" +
                businessNumber +
                "?text=" +
                encodeURIComponent(message);


            // Open WhatsApp with the prepared booking
            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    }

});
