/* =========================================================
   SAREE COLLECTION SWIPER
========================================================= */

const swiper = new Swiper(".sareeSwiper", {

    slidesPerView: 8,
    spaceBetween: 12,

    breakpoints: {

        0: {
            slidesPerView: 2,
            spaceBetween: 12,
        },

        576: {
            slidesPerView: 3,
            spaceBetween: 15,
        },

        768: {
            slidesPerView: 5,
            spaceBetween: 15,
        },

        992: {
            slidesPerView: 8,
            spaceBetween: 12,
        }

    }

});


/* =========================================================
   SAREE CARD ARROW
========================================================= */

const cardArrows = document.querySelectorAll(".card-arrow");

cardArrows.forEach((arrow) => {

    arrow.addEventListener("click", () => {

        swiper.slideNext();

    });

});


/* =========================================================
   OCCASION SWIPER
========================================================= */

const occasionSwiper = new Swiper(".occasionSwiper", {

    slidesPerView: 3,
    spaceBetween: 14,

    navigation: {
        nextEl: ".occasion-next",
        prevEl: ".occasion-prev",
    },

    pagination: {
        el: ".occasion-pagination",
        clickable: true,
    },

    breakpoints: {

        /* Mobile */
        0: {
            slidesPerView: 2,
            spaceBetween: 10,
        },

        /* Small tablet */
        576: {
            slidesPerView: 2,
            spaceBetween: 12,
        },

        /* Tablet */
        768: {
            slidesPerView: 3,
            spaceBetween: 14,
        },

        /* Desktop */
        992: {
            slidesPerView: 5,
            spaceBetween: 14,
        }

    }

});


/* =========================================================
   LATEST DESIGNS SWIPER
========================================================= */

const latestSwiper = new Swiper(".latestSwiper", {

    slidesPerView: 4,
    spaceBetween: 20,

    navigation: {
        nextEl: ".latest-next",
        prevEl: ".latest-prev",
    },

    breakpoints: {

        0: {
            slidesPerView:  1.2,
            spaceBetween: 15,
        },


        576: {
            slidesPerView: 2,
            spaceBetween: 18,
        },

        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        },

        1200: {
            slidesPerView: 4,
            spaceBetween: 20,
        }

    }

});


/* =========================================================
   PRODUCT RATING
========================================================= */

const ratingGroups = document.querySelectorAll(".product-rating");

ratingGroups.forEach(function (ratingGroup) {

    const stars = ratingGroup.querySelectorAll(".rating-star");

    stars.forEach(function (star) {

        star.addEventListener("click", function () {

            const starIcon = this.querySelector("i");

            // Agar star already filled hai → unfill
            if (starIcon.classList.contains("bi-star-fill")) {

                starIcon.classList.remove("bi-star-fill");
                starIcon.classList.add("bi-star");

            } 
            // Agar star empty hai → fill
            else {

                starIcon.classList.remove("bi-star");
                starIcon.classList.add("bi-star-fill");

            }

        });

    });

});


/* =========================================================
   WEDDING COLLECTION SWIPER
========================================================= */

const weddingSwiper = new Swiper(".weddingSwiper", {

    slidesPerView: 4,
    spaceBetween: 20,

    breakpoints: {

        /* Mobile */
        0: {
            slidesPerView: 1.2,
            spaceBetween: 15,
        },

        /* Small tablet */
        576: {
            slidesPerView: 2,
            spaceBetween: 18,
        },

        /* Tablet */
        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        },

        /* Desktop */
        1200: {
            slidesPerView: 4,
            spaceBetween: 20,
        }

    }

});


/* =========================================================
   FESTIVAL COLLECTION SWIPER
========================================================= */

const festivalSwiper = new Swiper(".festivalSwiper", {

    slidesPerView: 4,

    spaceBetween: 20,


    breakpoints: {

        /* Mobile */
        0: {

            slidesPerView: 1.2,

            spaceBetween: 15,

        },


        /* Small tablet */
        576: {

            slidesPerView: 2,

            spaceBetween: 18,

        },


        /* Tablet */
        768: {

            slidesPerView: 3,

            spaceBetween: 20,

        },


        /* Desktop */
        1200: {

            slidesPerView: 4,

            spaceBetween: 20,

        }

    }

});




// Scroll animation ke saare elements select karo
const revealElements = document.querySelectorAll(
    ".reveal-on-scroll"
);

// Observer create karo
const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            // Element screen mein aane par
            if (entry.isIntersecting) {

                // Animation start karo
                entry.target.classList.add("is-visible");

                // Ek baar animate hone ke baad observe karna band
                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);

// Har element ko observe karo
revealElements.forEach((element) => {
    revealObserver.observe(element);
});
