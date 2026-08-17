/* =========================================================
   SCHOOL MANAGEMENT SYSTEM
   MOBILE SIDEBAR JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       GET ELEMENTS
    ===================================================== */

    const menuButton = document.getElementById("menuButton");
    const sidebar = document.getElementById("sidebar");
    const sidebarOverlay = document.getElementById("sidebarOverlay");
    const navItems = document.querySelectorAll(".nav-item");


    /* =====================================================
       OPEN / CLOSE SIDEBAR
    ===================================================== */

    if (menuButton && sidebar && sidebarOverlay) {

        menuButton.addEventListener("click", function () {

            sidebar.classList.toggle("open");
            sidebarOverlay.classList.toggle("active");

        });

    }


    /* =====================================================
       CLOSE SIDEBAR WHEN OVERLAY IS CLICKED
    ===================================================== */

    if (sidebarOverlay && sidebar) {

        sidebarOverlay.addEventListener("click", function () {

            sidebar.classList.remove("open");
            sidebarOverlay.classList.remove("active");

        });

    }


    /* =====================================================
       NAVIGATION ITEM CLICK
    ===================================================== */

    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            /* Active menu */

            navItems.forEach(function (nav) {
                nav.classList.remove("active");
            });

            item.classList.add("active");


            /* Close mobile sidebar */

            if (window.innerWidth <= 800) {

                sidebar.classList.remove("open");
                sidebarOverlay.classList.remove("active");

            }

        });

    });


    /* =====================================================
       CLOSE SIDEBAR ON DESKTOP
    ===================================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 800) {

            sidebar.classList.remove("open");
            sidebarOverlay.classList.remove("active");

        }

    });

});