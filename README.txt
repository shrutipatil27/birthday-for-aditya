# Aditya Birthday Website — setup guide

## 1. Open the project
1. Extract `aditya_birthday_website.zip`.
2. Open the extracted `aditya_birthday_website` folder in VS Code.
3. Open `index.html` in a browser (or use the VS Code Live Server extension).

## 2. Add your photos
The current pictures are named `photo1.jpg.jpg` through `photo6.jpg.jpg`, and the page is set up to use those names. Keep the `.jpg.jpg` ending when replacing them, or rename the files to `photo1.jpg` through `photo6.jpg` and update the matching image paths in `index.html`.

If your photo is a PNG, either convert it to JPG or update the matching image filename in `index.html`.
Use copies of your photos, not the only originals. Crop/resize them if they are very large.

## 3. Add romantic background music
The current audio file is named `music.mp3.mp3`, and the page is set up to use that name. Keep that filename when replacing it, or rename it to `music.mp3` and update the audio path in `index.html`.
The music starts only after Aditya taps “Play our song” because browsers block automatic audio playback.
If you don't add music, the rest of the website still works.

## 4. Personalize the words
Open `index.html` and edit the visible text. Search for `Aditya`, `six months`, or the letter text to find the sections.
You can change photo captions too.

## 5. Test before sharing
Open `index.html` in Chrome. Check every photo, the music button, and the final surprise button.
Test on your phone too by opening the published website link.

## 6. Publish free with GitHub Pages
1. Sign in at https://github.com/ and create a new **public** repository, e.g. `birthday-for-aditya`.
2. Upload `index.html`, `style.css`, `script.js`, and the `images` and `audio` folders.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait a minute or two. Your website URL will look like:
   `https://YOUR-USERNAME.github.io/birthday-for-aditya/`

If GitHub Pages shows a 404, check that `index.html` is in the repository's top/root folder and that Pages is set to `main` and `/(root)`.

## Privacy note
A public GitHub Pages repository means the website files and photos can be viewed by anyone who has or finds the link. Don't upload private, intimate, or sensitive photos or personal details. If you want only Aditya to see it, share the link privately but remember that the site itself is not password-protected.
