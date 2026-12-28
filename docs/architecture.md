# Portfolio architecture

Next.js statically generates the home, Work, About, book and seven project pages. Server components render the copy, case studies and metadata. The three-item navigation uses the pathname to identify the current page. Inter and Source Serif 4 load locally. Cobalt, ivory and ink are defined in app/styles.css.

The homepage heading renders its complete opening phrase in HTML. The timer runs only while visible, with manual pause and a static reduced-motion option. Motion loads GSAP, ScrollTrigger, SplitText and Lenis through a separate client component. Phones defer these until the introduction approaches. The scroll timelines use CSS sticky containers, and reduced-motion mode displays the text sequentially. The standalone headline and code editor use their own local state.

Project and presentation rows share opposing CSS animations. The motion component observes each row to suspend offscreen work. Keyboard focus switches the row to a scrollable list. Presentation previews use a native dialog, arrow keys and Escape. Work also includes a Canvas 2D projection of rotating land points, with a cached ocean layer and a greeting field.

The hero is a layered portrait. Only the book needs WebGL. Stage retains a static cover and mounts the 3D volume near the viewport on fine-pointer devices that support WebGL 2. The renderer requests frames during setup and as the cover settles after pointer movement.
