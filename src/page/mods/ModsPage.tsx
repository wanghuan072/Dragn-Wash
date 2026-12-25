import Link from "@/components/DocumentLink";
import EditorialPage from "@/components/content/EditorialPage";
import { metadataFor } from "@/seo/metadata";
import styles from "@/style/content/editorial-page.module.css";
import { contentReview, gameStatus, localizationStatus } from "@/data/currentFacts";

export const metadata = metadataFor("mods", "/mods");

export default function ModsPage() {
  return <EditorialPage
    variant="reference"
    path="/mods"
    reviewedAt={contentReview.gameUpdateCheckedAt}
    eyebrow="CUSTOMIZATION STATUS"
    keyword="DRAG'N WASH MODS"
    title="Drag'n Wash Mods"
    subtitle="Localization, VR and Workshop status"
    lead="Find the community projects you can try now, check whether they match your game version and see what the developer has—and has not—announced about Steam Workshop support."
    image="/images/home/steam-6.webp"
    imageAlt="A dragon inside the Drag'n Wash wash station"
    verification={{scope:"Workshop, VR and community mod availability",platforms:"Official base game · third-party project notes",method:"Steam announcements and mod author documentation, reviewed December 25, 2026"}}
    answer={<><p>{gameStatus.workshop} {gameStatus.nativeVr} For translated dialogue, start with <Link href="/mods/localization">Localization v{localizationStatus.version}</Link>. For a headset, check the <a href="#vr">PC VR requirements</a> before installing.</p><p className={styles.source}><span className="badge">STATUS CHECKED DEC 25, 2026</span> <Link href="/updates#future-of-drag-n-wash">Read the developer-update timeline →</Link></p></>}
    sections={[
      {id:"status",title:"Drag'n Wash mods available now",content:<><table className={styles.table}><thead><tr><th>Feature</th><th>Status</th><th>What that means</th></tr></thead><tbody><tr><td>Localization mod</td><td>Third-party · v{localizationStatus.version}</td><td>{localizationStatus.languageCount} listed languages, update controls and platform-specific installers run through ModFramework {localizationStatus.frameworkVersion}.</td></tr><tr><td>Drag&apos;n Wash ModFramework</td><td>Third-party framework</td><td>Provides a Mods screen, settings, update notices and supporting tools for compatible community mods.</td></tr><tr><td>Steam Workshop</td><td>Developer priority · not released</td><td>The official announcement names the priority but supplies no launch date or live integration.</td></tr><tr><td>Native VR</td><td>Not listed officially</td><td>The unmodified game does not advertise a VR mode.</td></tr><tr><td><a href="#vr">VR mod</a></td><td>Community · v3.2.0</td><td>PC VR on Windows or the Windows build through Proton.</td></tr><tr><td><a href="#endless">Endless Mod</a></td><td>Community · Windows</td><td>Rotates visits after the story. Compatibility with the December build is unconfirmed.</td></tr><tr><td><a href="#loaders">Drag&apos;n Blaster</a></td><td>Community · v1.11.1</td><td>Optional sound and visual effects using MelonLoader.</td></tr><tr><td>Custom dragons / 3D models</td><td>No verified official workflow</td><td>Do not download extracted assets or follow a fan page that presents an invented install path.</td></tr></tbody></table><div className={styles.cards}><Link href="/mods/localization"><strong>Localization mod guide</strong><span>Languages, ModFramework, safe source and platform status</span></Link><Link href="/mods/localization#install"><strong>Installation steps</strong><span>Windows, Steam Deck and Linux</span></Link></div></>},
      {
        id: "compatibility",
        title: "Which mods work on your platform?",
        content: <>
          <p>Start with the game build you launch. On Linux, the native version and the Windows version running through Proton need different setups.</p>
          <table className={styles.table}>
            <thead><tr><th scope="col">Platform</th><th scope="col">Language packs</th><th scope="col">VR</th><th scope="col">Endless</th></tr></thead>
            <tbody>
              <tr><th scope="row">Windows</th><td>Installer</td><td>PC VR</td><td>Windows package</td></tr>
              <tr><th scope="row">Steam Deck</th><td>Native script</td><td>Unverified</td><td>Unverified</td></tr>
              <tr><th scope="row">Linux PC</th><td>Native script</td><td>Proton only</td><td>Unverified</td></tr>
              <tr><th scope="row">macOS</th><td>Experimental</td><td>Unverified</td><td>Unverified</td></tr>
            </tbody>
          </table>
          <h3>Can I use more than one mod?</h3>
          <p>Localization v{localizationStatus.version} uses BepInEx 5 and ModFramework {localizationStatus.frameworkVersion}. VR v3.2.0 ships with BepInEx 5 and an OpenXR bridge. Sharing a loader alone doesn’t establish that both plugins work together. The VR author lists the November and December builds. The language pack and Endless releases predate those patches.</p>
          <p>Back up your configuration and saves, then try one mod at a time. Check that your selected language survives a restart or that the headset displays the main menu before adding another plugin. If a problem begins after the second install, restore the last working setup and compare the same scene.</p>
          <Link href="/mods/localization#troubleshooting">Check whether the translation plugin loaded →</Link>
        </>,
      },
      {
        id: "loaders",
        title: "Which mod loader do you need?",
        content: <>
          <p>Read the plugin’s installation instructions before copying a DLL. Two downloads can both say “Mods” and still expect different folders.</p>
          <ul>
            <li><strong>BepInEx 5</strong> loads plugins for the translation and VR packages. Look for a startup entry in <code>BepInEx/LogOutput.log</code> after launching the game.</li>
            <li><strong>ModFramework</strong> runs on top of BepInEx. The translation mod uses it for the in-game Mods menu, settings and updates.</li>
            <li><strong>MelonLoader</strong> is the loader Kenresek specifies for Drag&apos;n Blaster. Its installer creates a separate Mods folder.</li>
          </ul>
          <h3>How to check Drag&apos;n Blaster</h3>
          <p>Version 1.11.1 adds configurable sound effects and visual clouds. With the game closed, put DragnBlaster.dll and the five sound folders together in the game’s Mods folder. Launch and press <kbd>F3</kbd> to open the panel. Click the mouse wheel to interact and scroll to zoom.</p>
          <p>A player reported that adding MelonLoader interrupted BepInEx plugins. If your language menu disappears, restore your last working setup and <Link href="/mods/localization#troubleshooting">check the loader log</Link>. Compatibility with the December patch and other loaders is unverified.</p>
          <h3>What does the Vortex extension do?</h3>
          <p>The Drag n Wash Extension listed on Nexus Mods adds game support to the Vortex mod manager. Check the loader required by each plugin separately. If a package includes a launcher or sound folders, check its file layout before enabling it in Vortex.</p>
        </>,
      },
      {
        id: "vr",
        title: "Can you play Drag'n Wash in VR?",
        content: <>
          <p>Yes, with a PC, a compatible headset and randomcat4’s <strong>Drag&apos;n Wash VR Mod</strong>. You need your own copy of the game. The headset connects to your computer, so you can’t install the game directly on a standalone headset.</p>
          <p>The author lists the November and December 2026 game builds as supported. The v3.2.0 package includes BepInEx 5.4 LTS and its own OpenXR components. If you already use another mod, back up your configuration before merging any files.</p>
          <h3>Starting the game after installation</h3>
          <p>Connect your headset and start your PC VR software first. Once the game opens, look for the mod version next to the game version on the main menu.</p>
          <table className={styles.table}>
            <thead><tr><th scope="col">Your setup</th><th scope="col">How to launch</th></tr></thead>
            <tbody>
              <tr><th scope="row">Windows · Steam</th><td>In Steam, open Properties → General → Launch Options. The author tested <code>%command% -force-d3d11 -force-gfx-direct</code>.</td></tr>
              <tr><th scope="row">Windows · itch.io</th><td>Run <code>Launch-VR.cmd</code> from the installed mod package. It supplies the graphics options for you.</td></tr>
              <tr><th scope="row">Linux · Steam</th><td>Use the Windows game through Proton. The author tested <code>WINEDLLOVERRIDES=winhttp=n,b %command% -force-d3d11 -force-gfx-direct</code>. The native Linux build is unsupported by this package.</td></tr>
            </tbody>
          </table>
          <h3>Finding the menu and using both hands</h3>
          <p>If the game opens on your monitor alone, press <kbd>F11</kbd> to retry VR. If the menu sits behind you or below eye level, face forward and press <kbd>F10</kbd> to recenter. Aim with the right controller and press its trigger to choose a dialogue response.</p>
          <p>For your first wash, hold the bucket in one hand and the sponge in the other. Dip the sponge into the water to refill it. You can keep both triggers released as you wash. Hold the right B button to adjust reach or switch to snap turning.</p>
        </>,
      },
      {
        id: "endless",
        title: "Can you keep playing after the credits?",
        content: <>
          <p>For repeat visits, hackysama’s <strong>Endless Mod</strong> for Windows rotates between Ryan, Conrad and Alexander after the last level. According to the author, the same dragon won’t appear twice in a row. Press <kbd>F7</kbd> to move on to the next visit.</p>
          <p>The mod changes the objectives and mutes story dialogue. If you want to see how a different answer changes a relationship, <Link href="/endings#replay-all-endings">plan another story run</Link> instead.</p>
          <p>Version 1.0.0 predates the <Link href="/updates#november-maintenance">November save format changes</Link>. Compatibility with the December build remains unverified. Keep a separate backup of your saves. If the game won’t open, check the <Link href="/updates#december-hotfix">December startup fix</Link> before trying to recover a slot.</p>
        </>,
      },
      {id:"before-installing",title:"Before installing any mod",content:<ol><li>Confirm the mod targets your current game version and operating system.</li><li>Read the author&apos;s original installation and removal directions.</li><li>Keep an untouched copy of replaced files, if the author instructs file replacement.</li><li>Remove the mod before reporting a possible base-game bug.</li><li>Check <Link href="/updates">recent updates</Link> after every game patch.</li></ol>},
      {id:"workshop",title:"Where to watch for Workshop news",content:<><p>The developer&apos;s “Future of Drag&apos;n Wash” announcement says Workshop support is the first development priority. Priority is not a shipping date. When it does arrive, official Steam news and the game&apos;s store/community pages are the reliable places to confirm it.</p><p className={styles.source}><Link href="/updates#future-of-drag-n-wash">Workshop development timeline →</Link></p></>},
    ]}
    related={[{label:"Localization mod",href:"/mods/localization"},{label:"Stores & Steam Deck",href:"/#buy"},{label:"Mod troubleshooting",href:"/troubleshooting/launch-performance"},{label:"Latest updates",href:"/updates"}]}
  />;
}
