# Frontend Mentor - Ping coming soon page solution

This is a solution to the [Ping coming soon page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ping-single-column-coming-soon-page-5cadd051fec04111f7b848da). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Submit their email address using an `input` field
- Receive an error message when the `form` is submitted if:
  - The `input` field is empty. The message for this error should say *"Whoops! It looks like you forgot to add your email"
  - The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say *"Please provide a valid email address"*

### Screenshot

![Project Screenshot](./images/project-screenshot.png)

### Links

- Solution URL: [http://127.0.0.1:3000/JavaScript/Ping%20Single%20Column%20Coming%20Soon%20Page/ping-coming-soon-page-master/index.html#]
- Live Site URL: [https://birumj.github.io/Ping-Coming-Soon-Page/]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow

### What I learned

In this project, I have learnt how to display an error message when an email is not entered.

```html
<a href="#" class="icon-container" id="facebook-icon">
        <img src="./images/contact icons/Blue Icons/icons8-facebook-24.png" class="icon-default" alt="facebook icon blue">
        <img src="./images/contact icons/White Icons/icons8-facebook-24.png" class="icon-hover" alt="facebook icon white">
      </a>
```

```css
.proud-of-this-css {
  /* Hide the hover icons by default */
.icon-hover {
    opacity: 0;
    top: 9px;
    left: 9px;
    position: absolute;
}
/* On hover, hide the default icon and show the hover icon */
.icon-container:hover .icon-default {
    opacity: 0;
}
.icon-container:hover .icon-hover {
    opacity: 1;
}
}
```

## Author

- GitHub - [Biru Basfore](https://github.com/BiruMJ)
- Frontend Mentor - [@BiruMJ](https://www.frontendmentor.io/profile/BiruMJ)
- LinkedIn - [@biru-basfore-8b52262a4](www.linkedin.com/in/biru-basfore-8b52262a4)

## Acknowledgments

In this project, I took the help of references online and searched Google.
