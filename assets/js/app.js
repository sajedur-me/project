// Year
$("#year").text(new Date().getFullYear());

// Close offcanvas when clicking outside (mobile)
$(document).on("click", function (e) {
  const $menu = $("#mainMenu");
  const $toggler = $(".navbar-toggler");
  if ($menu.hasClass("show") && !$(e.target).closest("#mainMenu, .navbar-toggler").length) {
    $toggler.trigger("click");
  }
});

// Improve dropdown on mobile: click to open, second click follows link
$('.navbar .dropdown > a').on('click', function(e){
  if (window.innerWidth < 992){
    e.preventDefault();
    $(this).next('.dropdown-menu').first().stop(true, true).slideToggle(150);
  }
});
