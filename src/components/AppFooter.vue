<template>
  <footer class="nhsuk-footer" role="contentinfo">
    <div class="nhsuk-width-container">
      <h2 class="nhsuk-u-visually-hidden">Support links</h2>
      <ul class="nhsuk-footer__list">
        <li><RouterLink to="/about">About this formulary</RouterLink></li>
        <li><a href="#" @click.prevent>Accessibility statement</a></li>
        <li><a href="#" @click.prevent>Contact the pharmacy team</a></li>
        <li><a href="#" @click.prevent>Report an error in content</a></li>
        <li><RouterLink to="/login">Editor sign in</RouterLink></li>
      </ul>
      <p class="nhsuk-footer__copyright nhsuk-body-s">
        Proof of concept. Content is for demonstration only and is not clinically validated.
      </p>
    </div>
  </footer>
</template>
