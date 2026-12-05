import React from 'react';
import Photo from './photo';

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const ShoeRack = () => (
  <>
    <h1>Sit-on Shoe Rack</h1>

    <p>
      I made a shoe rack! I designed it for a nook in my old apartment, and it
      fits perfectly. :)
    </p>
    <Photo src="https://i.imgur.com/pzwlY7Nh.jpg" alt="img" />

    <h2>Credits</h2>

    <p>
      This is my second woodworking project ever. During the process of making
      this shoe rack, I was constantly learning from{" "}
      <ExternalLink href="https://studentlife.mit.edu/news/mit-hobby-shop-welcomes-hayami-arakawa-and-coby-unger">Hayami Arakawa</ExternalLink>{" "}
      and{" "}
      <ExternalLink href="https://www.cobyungerdesign.com/">Coby Unger</ExternalLink>,
      who are the shop masters at{" "}
      <ExternalLink href="https://studentlife.mit.edu/hobbyshop/contact-us/our-staff">MIT Hobby Shop</ExternalLink>.
      They taught me everything from using a measuring tape to operating a
      planer. I'm incredibly grateful for the patience they had when teaching
      me their skills.
    </p>

    <h2>Design</h2>

    <p>
      Since I was designing for a very small entrance nook that is directly
      connected some upwards stairs, there are several things that I took into
      consideration:
    </p>
    <ul>
      <li>The door should be able to open fully</li>
      <li>I should be able to reach my shoes easily when sitting on the stairs</li>
      <li>It should hide the clutter as much as possible</li>
    </ul>

    <p>After several iterations, I settled on this design, which has several features:</p>
    <ul>
      <li>
        It has an upper side and a lower side, so that I can throw my bags
        onto the lower part very easily. The shoes also wouldn't be higher
        than my nose when I put on my shoes on the stairs (otherwise it
        wouldn't feel nice).
      </li>
      <li>
        The openings on the side allow me to reach the shoes easily when
        sitting on the stairs.
      </li>
      <li>
        I also planned to put some hooks on the sideboard, but I took them out
        because of the time constraint (I will just use 3M hooks).
      </li>
    </ul>

    <p>
      For the aesthetics, the bevels on the molding were inspired by{" "}
      <ExternalLink href="https://www.foureyesfurniture.com/shop-plans/desquire-desk-plans">The Desquire Desk from Foureyes Furniture</ExternalLink>.
    </p>
    <Photo src="https://i.imgur.com/KpjwfnUh.png" />

    <h2>Process</h2>

    <p>
      I started this project by cutting a sheet of 3/4'' maple plywood into
      pieces of the correct size (dimensions see the{" "}
      <a href="http://www.yunyizhu.info/woodworking/2_shoe-rack/shoe-rack-plan.pdf">plan</a>.
    </p>
    <Photo src="https://i.imgur.com/62aS7A6h.jpg" />

    <p>
      I then cut dados and rabbets on each piece so that the joint together
      into the correct shape.
    </p>
    <Photo src="https://i.imgur.com/pu5c97Ih.jpg" />

    <p>
      I then glued them together. I glued the left section (larger part) on
      the first day, and the right section (smaller part) on the second day.
    </p>
    <Photo src="https://i.imgur.com/tFALtznh.jpg" />
    <p>Gluing the left section</p>
    <Photo src="https://i.imgur.com/iFcf5n4h.jpg" />
    <p>Gluing the right section</p>

    <p>
      I then went on with the moldings. I milled some cherry lumber and cut
      them into strips.
    </p>
    <Photo src="https://i.imgur.com/8uyxzpeh.png" />
    <p>Process of making the molding</p>

    <p>I then glued all the molding pieces onto the frame.</p>
    <Photo src="https://i.imgur.com/8m1jncLh.jpg" />

    <p>
      Since I used rabbet joints instead of miter joints on the plywood part,
      there were some exposed plywood edges on the top plane of the rack. I
      covered them with the scraps from the beveled molding (the remaining
      tiny triangle part), and later sanded them down so that they only barely
      cover the plywood edges.
    </p>
    <Photo src="https://i.imgur.com/rEnVTdqh.jpg" />
    <p>Cover exposed plywood edges</p>
    <Photo src="https://i.imgur.com/3HLxiXYh.jpg" />
    <p>After sanding down the covering wood</p>

    <p>
      I then attached the back panels (1/4'' maple plywood) with thin strips
      of ash (1/4'' by 1/4''). This is better than directly sticking the back
      panel into the frame because the glue wouldn't go to the inside of the
      rack.
    </p>
    <Photo src="https://i.imgur.com/hqdmlyhh.jpg" />

    <p>
      After a lot of sanding, I put three layers of Danish Oil as finishing,
      and here's the final product (excluding the base). I then made a
      butt-joint base for it, and it's officially done!
    </p>
    <Photo src="https://i.imgur.com/EUhturNh.jpg" />

    <p>Moving it to my apartment.</p>
    <Photo src="https://i.imgur.com/hlGIsdEh.jpg" />

    <h2>Result</h2>

    <p>It fits perfectly!</p>
    <Photo src="https://i.imgur.com/KZtWXj8h.jpg" />
    <Photo src="https://i.imgur.com/Xv7I4XYh.jpg" />
    <Photo src="https://i.imgur.com/F84RGt9h.jpg" />
  </>
);

export default ShoeRack;
