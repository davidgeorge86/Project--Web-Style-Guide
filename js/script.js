(function ($) {

   // Common scripts that run as soon as the page loads
   SetupGlobal();

   // Page specific code for each class
   $.each(document.body.className.split(/\s+/), function (i, classnm) {
      runPageCode(classnm);
   });

})(this.jQuery);


function runPageCode(pageClass) {
   switch (pageClass) {
      case "page":

		console.log('This code is executing.');

		// Code to execute
		// $('section').click (function(e) {

		// 	$(this).parent('section').toggleClass('active');
		// 	e.preventDefault();
		// });

		break;

   }
}

document.addEventListener('DOMContentLoaded', function(){ 
	
	// the JavaScript you want to run after the page loads

	// grab the sections (targets) and menu_links (triggers)
   // for menu items to apply active link styles to
	const sections = document.querySelectorAll('.template-section');
	const menu_links = document.querySelectorAll('.nav-item a');

	// functions to add and remove the active class from links as appropriate
	const makeActive = (link) => menu_links[link].classList.add('active');
	const removeActive = (link) => menu_links[link].classList.remove('active');
	const removeAllActive = () =>
		[...Array(sections.length).keys()].forEach((link) => removeActive(link));

	// change the active link a bit above the actual section
   // this way it will change as you're approaching the section rather
   // than waiting until the section has passed the top of the screen
	const sectionMargin = 200;

	// keep track of the currently active link
   // use this so as not to change the active link over and over
   // as the user scrolls but rather only change when it becomes
   // necessary because the user is in a new section of the page
	let currentActive = 0;

	// listen for scroll events
	window.addEventListener('scroll', () => {

		// check in reverse order so we find the last section
		// that's present - checking in non-reverse order would
		// report true for all sections up to and including
		// the section currently in view
		//
		// Data in play:
		// window.scrollY    - is the current vertical position of the window
		// sections          - is a list of the dom nodes of the sections of the page
		//                     [...sections] turns this into an array so we can
		//                     use array options like reverse() and findIndex()
		// section.offsetTop - is the vertical offset of the section from the top of the page
		// 
		// basically this lets us compare each section (by offsetTop) against the
		// viewport's current position (by window.scrollY) to figure out what section
		// the user is currently viewing
		const current = sections.length - [...sections].reverse().findIndex((section) => window.scrollY >= section.offsetTop - sectionMargin ) - 1

		// only if the section has changed
    	// remove active class from all menu links
    	// and then apply it to the link for the current section
		if (current !== currentActive) {
			removeAllActive();
			currentActive = current;
			makeActive(current);
		}
  });
}, false);


// Highlight active <Section> in view on page
// window.addEventListener("load", function() {
//   //Query objects on document load
//   const sections = document.querySelectorAll("section")
//   console.log(`We have ${sections.length} sections`)
  
//   // Create options for Observer:
//   const options = {
//     rootMargin: '300px 0px',
//     threshold: [0.25, 0, 0.25, 0]
//   }
  
//   // Create instance of IO:
//   let observer = new IntersectionObserver(entries => {
//     entries.forEach(entry => {
//       if (entry.intersectionRatio > 0) {
//         entry.target.classList.add('active')
//       } else {
//         entry.target.classList.remove('active')
//       }
//     })
//   }, options)
  
//   // Iterate over each queried el, and add observer:
//   sections.forEach(section => { 
//     observer.observe(section)
//   })
  
  
// })

function SetupGlobal() {

	//Calculate the height of <header>
   //Use outerHeight() instead of height() if have padding
   var aboveHeight = $('.header').outerHeight();

	// Sticky menu
	$(window).scroll(function() {

		//if scrolled down more than the header’s height
		if ($(window).scrollTop() > aboveHeight) {

			// if yes, add “fixed” class to the <nav>
			// add padding top to the #content (value is same as the height of the nav)
			$('.navbar').addClass('navbar-fixed').css('top','0').next().css('padding-top','105.78px');

		} else {

			// when scroll up or less than aboveHeight, remove the “fixed” class, and the padding-top
			$('.navbar').removeClass('navbar-fixed').next().css('padding-top','0');
		}

	});

	window.addEventListener("scroll", function() {
		const button = document.getElementById("backToTop");
		if (window.scrollY > 300) { // Show after 300px
			button.classList.add("show");
		} else {
			button.classList.remove("show");
		}
	});

}

// Copy the colour value from the page swatch.

	// let colorValue = getElementById('colorValue');

	function copyColor() {

		const hexColor = document.getElementById('colorValueHex').innerText;
		navigator.clipboard.writeText(hexColor)
		.then (()=> {
			alert('Colour has been copied.');
		})
		.catch(err => {
			console.log('Failed to copy due to :' + err);
		})

	}

	// $('copy-btn').click(copyColor) {

	// 	execCommand('copy');

	// }