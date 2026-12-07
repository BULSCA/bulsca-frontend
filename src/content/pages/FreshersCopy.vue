<script setup lang="ts">
import LegacyPhoto from '@/components/LegacyPhoto.vue'
import FreshersClubs from '@/components/FreshersClubs.vue'
</script>

<template>
  <div class="legacy-copy">
    <div class="container-responsive">
      <h2>Welcome</h2>
      <div class="-mt-3 text-gray-500 text-sm mb-1 indent-3">
        Jump to: <a href="#clubs" class="text-gray-500 hover:text-gray-800">Clubs</a>,
        <a href="#gallery" class="text-gray-500 hover:text-gray-800">Gallery</a>,
        <a href="#faq" class="text-gray-500 hover:text-gray-800">FAQ</a>
      </div>
      <p>
        to the British Universities Lifesaving Clubs Association (BULSCA) Freshers' page! We are the
        national governing body for university lifesaving clubs in the UK. We are here to help you
        find your nearest university lifesaving club, and to provide you with all the information
        you need to get involved in lifesaving at university.
      </p>

      <br />
      <h3>Lifesaving?</h3>
      <p>
        Lifesaving is a sport that combines swimming, lifesaving and first aid. It is a fun and
        sociable sport that provides a great way to keep fit and make new friends. Lifesaving is a
        great way to develop your swimming, first aid skills, and to learn how to save lives. as
        well as a great way to get involved in university life and to try something new.
        <br />
        Check out the video below from the Royal Life Saving Society UK to find out more about
        lifesaving.
      </p>
      <br />
      <div class="w-full flex justify-center relative">
        <iframe
          class="w-[90%] aspect-video"
          src="https://www.youtube-nocookie.com/embed/5Jz1vySXorw?si=RaieqnAttSfZUdNE"
          title="YouTube video player"
          frameborder="0"
          allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;
          "
          :allowfullscreen="true"
          loading="lazy"
        ></iframe>
      </div>

      <br />
      <FreshersClubs />
      <h3 id="gallery" class="scroll-mt-24">Gallery</h3>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (1).jpeg"
            loading="lazy"
            class=""
            alt=""
          />
        </div>
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (2).jpeg"
            loading="lazy"
            class="w-full"
            alt=""
          />
        </div>
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (3).jpeg"
            loading="lazy"
            class="w-full"
            alt=""
          />
        </div>
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (4).jpeg"
            loading="lazy"
            class="w-full"
            alt=""
          />
        </div>
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (5).jpeg"
            loading="lazy"
            class="w-full"
            alt=""
          />
        </div>
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (6).jpeg"
            loading="lazy"
            class="w-full"
            alt=""
          />
        </div>
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (7).jpeg"
            loading="lazy"
            class="w-full"
            alt=""
          />
        </div>
        <div class="w-full max-h-80 overflow-hidden flex items-center justify-center">
          <LegacyPhoto
            src="/storage/photos/freshers/freshers (8).jpeg"
            loading="lazy"
            class="w-full"
            alt=""
          />
        </div>
      </div>

      <br />
      <h3 id="faq" class="scroll-mt-24">FAQ</h3>

      <details class="faq" name="freshers-faq">
        <summary>Do I need to be able to swim?</summary>
        <p>
          Sort of. On the first aid side you don't need to be able to swim at all. However, on the
          swimming side we recommend that you can swim at least one length (25m) of a pool without
          stopping.
        </p>
      </details>
      <details class="faq" name="freshers-faq">
        <summary>Is this the same as Lifeguarding?</summary>
        <p>
          Lifesaving crosses with Lifeguarding in many ways, however its also different in that we
          regularly train, compete and hold socials within individual clubs and across competitions.
          It an excellent way to maintain your lifeguarding skills or become one, with clubs running
          NPLQ's all year round.
        </p>
      </details>
      <details class="faq" name="freshers-faq">
        <summary>There isn't a club at my university?</summary>
        <p>
          We're sorry to hear that, but if you get in touch with our Club Development manager they
          can help you to find a local club, or organise the process of setting up a club with your
          univesity and local RLSS branch. You can contact them using
          <RouterLink to="/contact-form?department=development" class="link"
            >our contact form</RouterLink
          >
        </p>
      </details>
      <details class="faq" name="freshers-faq">
        <summary>
          I have a disability / long term health condition, is lifesaving accessible to me?
        </summary>
        <p>
          Yes, we strive to make lifesaving inclusive to all and can implement reasonable
          adjustments to ensure your access. Please check out the
          <RouterLink to="/welfare" class="link">welfare page</RouterLink> of the website and if you
          have any questions reach out to our friendly welfare officer using
          <RouterLink to="/contact-form?department=welfare" class="link"
            >our contact form</RouterLink
          >
        </p>
      </details>
    </div>
  </div>
</template>
