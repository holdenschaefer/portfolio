// Edit the article text and image references below.
window.portfolioPosts.push({file: "blogs/qgis-first-impressions.js", html: `<article id="post-1798560545075"><details><summary><time datetime="2026-12-29">2026-12-29</time><h3>5 Things that Surprised Me When I Opened QGIS for the First Time</h3></summary><div class="prose">If you have spent years working inside commercial GIS ecosystems, opening an open-source desktop GIS like QGIS for the first time feels a bit like stepping into a familiar kitchen where someone rearranged all the cabinets. The core ingredients are all there, yet the workflow, interface, and capabilities carry a distinct personality.
When I finally downloaded QGIS on my computer and booted it up to see what the open-source world had to offer, I expected a stripped-down, clunky alternative to proprietary software. Instead, I was genuinely caught off guard. Here are five things that surprised me the first time I opened QGIS. 



1. There Was No Login Screen, License Manager, or Paywall
After years of managing software licenses, checking out extensions, and troubleshooting portal authentication errors, the most jarring part of opening QGIS was how fast it launched. You download the installer, double-click the icon, and the workspace opens immediately. Every core analysis tool, cartographic option, and data management utility is unlocked out of the box—no license tiers, no "Standard vs. Advanced" restrictions, and no subscription renewals.

<figure data-key="[photo 1]"><img src="images/qgis-photo-01.jpg" alt="" loading="lazy"></figure>

2. The Interface Felt Both Familiar and Refreshingly Uncluttered
I anticipated a steep, intimidating learning curve, but the default layout made immediate sense. The Layers panel and Browser panel sit neatly on the left, the map canvas takes center stage, and the Processing Toolbox docks cleanly on the right. Instead of hunting through nested ribbons to find basic geoprocessing tools, typing a keyword into the Processing Toolbox search bar brings up everything instantly—including tools from GRASS, SAGA, and GDAL right alongside native QGIS algorithms.

<figure data-key="[photo 2]"><img src="images/qgis-photo-02.jpg" alt="" loading="lazy"></figure>

3. Adding Basemaps Wasn’t Built-In by Default (Until I Found Plugins)
One of my first instincts when testing a new map canvas is to throw an aerial imagery or street basemap underneath my data to verify projections. On a fresh install, QGIS doesn’t hand you a flashy gallery of pre-loaded corporate basemaps. At first, that felt like a limitation—until I opened the Plugins menu. Within thirty seconds of installing the QuickMapServices plugin, I had instant access to dozens of free tile layers, satellite imagery, and OpenStreetMap feeds. That moment made the power of the QGIS plugin ecosystem click: the base software stays lightweight, and you bolt on only the exact tools you actually need. The only drawback to it was that you have to add the reference layer separately; whereas, with ArcGIS Pro it loads them both automatically.

<figure data-key="[photo 3]"><img src="images/qgis-photo-03.jpg" alt="" loading="lazy"></figure>

<figure data-key="[photo 4]"><img src="images/qgis-photo-04.jpg" alt="" loading="lazy"></figure>

4. Drag-and-Drop Data Handling Just Works
Coming from environments where importing certain file formats requires dedicated conversion tools or strict folder connections, I was amazed by how forgiving QGIS is with raw spatial data. I downloaded a mix of KMLs and LAZ files from an online source and dragged them straight from my file explorer onto the map canvas. QGIS read every single one without complaint, automatically handled on-the-fly projection alignment, and let me inspect attribute tables immediately.

<figure data-key="[photo 5]"><img src="images/qgis-photo-05.jpg" alt="" loading="lazy"></figure>

<figure data-key="[photo 6]"><img src="images/qgis-photo-06.jpg" alt="" loading="lazy"></figure>

5. The Cartographic Control Right Inside Layer Properties
I assumed open-source mapping meant settling for basic, utilitarian styling unless you exported your data to graphic design software. Opening the Symbology tab proved me wrong. Features like live layer blending modes, drop shadows, geometry generators, and rule-based styling are built directly into the standard layer properties—no advanced cartography extension required. I would say that it varies greatly from what I’m used to, but with some getting used to, the process of symbolizing would go very fast.

<figure data-key="[photo 7]"><img src="images/qgis-photo-07.jpg" alt="" loading="lazy"></figure>

Final Thoughts
Opening QGIS for the first time challenged my assumption that "free" means "compromised." While every GIS platform has its own quirks and strengths, seeing how fast, capable, and community-driven QGIS is right out of the box made it clear why so many geospatial professionals keep it installed alongside—or instead of—commercial tools.
If you have been putting off trying QGIS because you are comfortable in your current workflow, take twenty minutes to download it and drag a few local datasets onto the canvas. You might be surprised by how quickly it feels like home.</div><a href="#post-1798560545075">Post link ↗</a></details></article>`});
