# EmberFyre UI

![EmberFyre winter banner](winter.png)

[Desktop](previews/fivehome1440.jpg) · [Mobile](previews/fivehome390.jpg) · [Animated companion](svg/expressions.svg) · [Avatar frames](svg/garden.svg)

Open index.html in a current desktop or mobile browser. No server is required for this prototype.
Routes include #library, #library/notes, #novel/0, #read/1, #profile, #login, #register, #reset, #browse, #settings and #rankings.

## Artwork
The vector files in svg are self-contained and editable. Open expressions.svg for the four Ash states, garden.svg for six new frames and collection.svg for the original seven. The Books filters cover the local catalog only. Genre membership is based on public listings. Rankings show the six popular titles from the catalog snapshot. Frame art is 238% of the avatar diameter and centered on the avatar. Preserve overflow. ash.svg is the chibi girl. lodge.svg is the library illustration. CSS and HTML handle interaction and text. Existing banners, forest, still life and concept covers are raster assets. Confirm wallpaper and cover rights and replace the sample cover sprite with production covers. Keep font licenses with the fonts.

## Integration
The three short preview chapters are original demo text for the featured novel layout. The public title page required authentication. Replace chapters, titles, counts, cover paths and rankings with authorized catalog results. Bind chapter IDs and passage offsets to a revision. Use authenticated account storage for highlights, notes, reading and playback positions, library, profile, comments and replies. Demo storage uses the local browser and has no account isolation. Payments open the specified Ko-fi pages. Assemble destinations on a server if link harvesting is a concern.

Login, signup and password recovery are UI previews. They do not send credentials. Google and email appeared on the live sign-in page. The additional providers are design suggestions. Configure provider sign-in, moderation and password recovery separately. Connect the Discord bot and validate frame ownership, pricing and point balances server-side. New demo profiles start at 9,100 points. Existing profiles keep their local balance.

## Narration
The two synthesized voices are Kokoro-82M Heart and Bella. Static WAV tracks under audio correspond to chapters 1 to 3. No model download or speech service is needed for playback. For production, generate and store audio per authorized chapter revision and voice, updating URLs in friend.js. The model and development dependencies are not included in this repository.



## Admin studio

Open [admin.html](admin.html) directly or use Settings → Admin studio. All data is fictional and local. Connect the overview to the existing access checks and permission-filtered statistics before integration. The demo never schedules or publishes real content.
Open admin.html#Titles and click Chapters beside a novel. Try Bulk upload with the files in sample-chapters. The HTML and Markdown editor shows raw source. This prototype uses localStorage, so use sample data only. Titles and account controls are illustrative. No files, announcements or changes are sent to the live site.
