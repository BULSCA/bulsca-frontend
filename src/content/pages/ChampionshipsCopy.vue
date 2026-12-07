<template>
  <div class="legacy-copy">
    <div class="container-responsive">
      <div class="image-link-group">
        <div
          class="image-link"
          style="
            background-image: url(/storage/photos/champs/2026/champs-logo.JPG);
            background-size: contain;
          "
        >
          <RouterLink to="/competitions/championships/2026" class="">Champs 2026 Info</RouterLink>
        </div>

        <div
          class="image-link"
          style="
            background-image: url(/storage/photos/champs/2026/champs-logo-2.JPG);
            background-size: contain;
          "
        >
          <RouterLink to="/competitions/championships/2026#entries" class=""
            >Champs 2026 Entries</RouterLink
          >
        </div>
      </div>
      <br />

      <a href="#previous" class="block text-right">Looking for previous years?</a>
    </div>

    <div class="container-responsive">
      <h2 class="header">The Championships</h2>
      <p>
        The BULSCA Student Championships is the highlight of the year, where clubs come together and
        compete in a two day competition.
        <br /><br />
        On the first day, the competition takes the same form as the RLSS National Speed
        Championships. Clubs form teams consisting of up to twelve members, who take part in various
        individual and relay events.
        <br /><br />
        The second day, takes the form of a normal league competition with the exception of the
        speed events. The clubs from the first day split into three teams of four, who compete in
        all team events.
        <br />
        <br />
        The overall Championships result is formed from the results of the first and second day
        combined.
      </p>
    </div>

    <div class="container-responsive">
      <h2 class="header">Saturday</h2>
      <p>
        When everyone comes crawling back to show off just how good at swimming they truely are!
      </p>
      <br />
      <div class="grid md:grid-cols-2 grid-cols-1 gap-2">
        <div>
          <h2 class="header header-small">Individual Events</h2>
          <ul class="list-disc list-inside">
            <li>200m Obstacles</li>
            <li>12.5m Line Throw</li>
            <li>50m Manikin Carry</li>
            <li>100m Rescue Medley</li>
            <li>100m Manikin Carry with Fins</li>
            <li>100m Manikin Tow with Fins</li>
            <li>200m Super Lifesaver</li>
          </ul>
        </div>
        <div>
          <h2 class="header header-small">Relay Events</h2>
          <ul class="list-disc list-inside">
            <li>4 x 50m Obstacles Relay</li>
            <li>4 x 10m Line Throw Relay</li>
            <li>4 x 25m Manikin Tow Relay</li>
            <li>4 x 50m Medley</li>
            <li>4 x 50m Pool Lifesaver Relay</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="container-responsive">
      <div>
        <h2 class="header">Sunday</h2>
        <p>A bit more traditional...</p>
        <br />
        <h2 class="header header-small">Individual Events</h2>
        <ul class="list-disc list-inside">
          <li>Dry SERC</li>
          <li>Wet SERC</li>
          <li>RNLI SERC</li>
          <li>4x 12m Line Throw</li>
          <li>4x 50m Swim &amp; 50m Tow</li>
        </ul>
      </div>
    </div>
  </div>
</template>
