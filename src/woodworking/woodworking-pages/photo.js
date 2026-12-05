import React from 'react';

// One photo in a woodworking project page.
const Photo = ({ src, alt = "Imgur" }) => (
  <p>
    <img src={src} alt={alt} />
  </p>
);

export default Photo;
