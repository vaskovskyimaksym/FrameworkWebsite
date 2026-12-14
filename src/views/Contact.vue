<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const submitted = ref(false)

function submitForm() {
  submitted.value = true
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: '',
  }
}
</script>

<template>
  <main class="contact-page">
    <section class="contact-hero">
      <div class="contact-hero-text">
        <h1 ><span class="highlight">Contact Us</span></h1>
        <p class="intro">
          Have a question about a product or need help choosing furniture?
          Our team is happy to help.
        </p>
      </div>
    </section>

    <section class="contact-content">
      <div class="contact-details">
        <h2>Get in Touch</h2>

        <div class="contact-card">
          <h3>Address</h3>
          <p>Furniture House<br/>123 Furniture Street</p>
        </div>

        <div class="contact-card">
          <h3>Phone</h3>
          <p><a href="tel:+1234567890">+1 234 567 890</a></p>
        </div>

        <div class="contact-card">
          <h3>Email</h3>
          <p><a href="mailto:info@furniturehouse.com">info@furniturehouse.com</a></p>
        </div>

        <div class="contact-card">
          <h3>Working Hours</h3>
          <p>Monday-Friday: 9:00-18:00<br/>Saturday: 10:00-16:00</p>
        </div>
      </div>

      <div class="contact-form-container">
        <h2>Send a Message</h2>

        <p v-if="submitted" class="success-message" role="status">
          Thank you! Your message has been sent.
        </p>

        <form class="contact-form" @submit.prevent="submitForm">
          <label>
            <span>Name</span>
            <input v-model="form.name" type="text" required placeholder="Your name"/>
          </label>

          <label>
            <span>Email</span>
            <input v-model="form.email" type="email" required placeholder="Your email"/>
          </label>

          <label>
            <span>Subject</span>
            <input v-model="form.subject" type="text" required placeholder="How can we help?"/>
          </label>

          <label>
            <span>Message</span>
            <textarea v-model="form.message" required rows="6" placeholder="Write your message"/>
          </label>

          <button class="btn submit-button" type="submit">Send Message</button>
        </form>
      </div>
    </section>
  </main>
</template>

<style scoped>
.contact-page {
  text-align: center;
}

.contact-hero {
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 70px 20px;
  border-radius: 30px;
  background-color: rgba(0, 0, 0, 0.45);
  background-image: url('@/assets/header.jpg');
  background-position: center;
  background-size: cover;
  background-blend-mode: darken;
}

.contact-hero-text {
  max-width: 760px;
  color: var(--color-white);
}

.contact-hero h1 {
  color: var(--color-white);
}

.intro {
  margin: 0 auto;
  font-size: 20px;
  font-weight: 600;
}

.contact-content {
  display: flex;
  gap: 30px;
  padding-top: 50px;
  text-align: left;
}

.contact-details {
  border: 3px solid var(--color-border);
  border-radius: 30px;
  padding: 30px;
  width: 30%;
}

.contact-form-container {
  border: 3px solid var(--color-border);
  border-radius: 30px;
  padding: 30px;
  width: 70%;
}

.contact-details h2,
.contact-form-container h2 {
  margin-bottom: 20px;
}

.contact-card {
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border);
}

.contact-card:last-child {
  border-bottom: 0;
}

.contact-card h3 {
  margin: 0 0 6px;
  font-size: 20px;
}

.contact-card p {
  margin: 0;
}

.contact-card a {
  font-size: inherit;
  font-weight: 600;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.contact-form label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-weight: 700;
}

.contact-form input,
.contact-form textarea {
  box-sizing: border-box;
  width: 100%;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  padding: 12px;
  background: var(--color-white);
  color: var(--color-heading);
  font: inherit;
}

.contact-form input {
  height: 48px;
}

.contact-form textarea {
  resize: vertical;
}

.submit-button {
  align-self: flex-start;
  font: inherit;
  font-weight: 700;
  font-size: 18px;
}

.success-message {
  margin: 0 0 20px;
  padding: 12px;
  border: 2px solid var(--color-heading);
  border-radius: 12px;
  font-weight: 700;
}

@media (max-width: 900px) {
  .contact-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .contact-hero {
    min-height: 360px;
  }

  .contact-hero h1 {
    font-size: 38px;
  }

  .contact-details,
  .contact-form-container {
    padding: 20px;
  }
}
</style>
