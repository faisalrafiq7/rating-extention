# 🎬 Movie Ratings Extension

A Chrome browser extension that displays **IMDB**, **Rotten Tomatoes**, and **Metacritic** ratings directly on Netflix pages while you browse.

## ✨ Features

- 🎯 **Automatic Detection**: Automatically detects movie/show titles on Netflix
- 🌟 **Multiple Ratings**: Shows ratings from IMDB, Rotten Tomatoes, and Metacritic
- 🎨 **Seamless Integration**: Ratings appear right next to Netflix's maturity rating
- 🍅 **Smart Icons**: Rotten Tomatoes icon changes based on score:
  - 🟢 **Splat** (<60%)
  - 🍅 **Fresh** (60-75%)
  - 🏆 **Certified Fresh** (>75%)
- 🔄 **Real-time Updates**: Continuously monitors as you browse through different titles

## 🚀 Installation

### Step 1: Get Your OMDb API Key

1. Visit [OMDb API](http://www.omdbapi.com/apikey.aspx)
2. Select the **FREE** tier (1,000 daily requests)
3. Enter your email address
4. Check your email and **activate** your API key by clicking the verification link
5. Copy your API key

### Step 2: Configure the Extension

1. Clone or download this repository
2. Open `background.js` in a text editor
3. Find line 3: `const OMDB_API_KEY = 'YOUR_API_KEY_HERE';`
4. Replace `'YOUR_API_KEY_HERE'` with your actual API key
5. Save the file

### Step 3: Load the Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the extension directory (the folder containing `manifest.json`)
5. The extension should now appear in your extensions list

## 🎮 Usage

1. Go to [Netflix](https://www.netflix.com)
2. Open any movie or TV show page
3. The ratings will automatically appear next to the maturity rating (e.g., U/A 16+)
4. Browse through different titles - ratings update automatically!

## 🔧 How It Works

1. **Content Script** (`content.js`) runs on Netflix pages and monitors the DOM for movie titles
2. When a title is detected, it sends a message to the **Background Script**
3. **Background Script** (`background.js`) fetches ratings from the OMDb API
4. Ratings are sent back to the content script
5. **Visual badges** with icons are injected next to Netflix's maturity rating

## 🐛 Troubleshooting

### Ratings Not Showing

1. **Check API Key**: Make sure you've added your OMDb API key in `background.js`
2. **Verify API Key**: Visit the service worker console:
   - Go to `chrome://extensions/`
   - Find your extension
   - Click **"service worker"** (blue link)
   - Check for any error messages
3. **Check Console**: Open DevTools (F12) on Netflix and look for any error messages
4. **Reload Extension**: Go to `chrome://extensions/` and click the reload button (circular arrow icon)

### API Limit Exceeded

The free OMDb API tier allows 1,000 requests per day. If you exceed this:
- Wait 24 hours for the limit to reset
- Or upgrade to a paid tier at [OMDb API](http://www.omdbapi.com/apikey.aspx)

### Movie Not Found

Some movies/shows might not be available in the OMDb database. This is normal and expected behavior.

## 🌐 Future Enhancements

- [ ] Add support for Amazon Prime Video
- [ ] Add support for Disney+, Hulu, HBO Max, etc.
- [ ] Cache ratings to reduce API calls
- [ ] Add user preferences/settings interface
- [ ] Add option to show/hide specific rating sources
- [ ] Add support for more rating sources (Letterboxd, etc.)
- [ ] Add keyboard shortcuts

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Credits

- **OMDb API** for providing movie ratings data
- Rating service logos belong to their respective owners (IMDB, Rotten Tomatoes, Metacritic)

## ⚠️ Disclaimer

This is an unofficial extension and is not affiliated with Netflix, IMDB, Rotten Tomatoes, or Metacritic. This extension is for educational and personal use only.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.
