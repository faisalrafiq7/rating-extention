console.log("Background Script Loaded");

// Get your free API key from http://www.omdbapi.com/apikey.aspx
const OMDB_API_KEY = 'YOUR_API_KEY_HERE';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';


async function fetchMovieRatings(movieTitle){
    console.log("Fetching ratings for: ", movieTitle);

    try {
        const url = `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(movieTitle)}`;
        console.log("API URL: ", url);


        const response = await fetch(url);
        const data = await response.json();

        console.log("API Response: ", data);

        if(data.Response === "True"){

            const ratings = {
                imdb: data.imdbRating || 'N/A',
                rottenTomatoes: 'N/A',
                metacritic: data.Metascore,
                title: data.Title,
                year: data.Year,
                plot: data.Plot
            };

            if(data.Ratings && data.Ratings.length>0){

                const rtRating = data.Ratings.find( rating =>
                    rating.Source=== "Rotten Tomatoes"
                );
                if(rtRating){
                    ratings.rottenTomatoes = rtRating.Value;
                };

                console.log("Extracted Ratings", ratings)
                return ratings;
            } else {
                consolde.log("Movie not found: ", data.Error);
                return null;
            }
        }
        

    }
    catch(error){
        console.error("Error fetching ratings:", error);
        return null;
    }

}


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    console.log("Background received message:", message);

    if (message.type === 'GET_RATINGS'){

        fetchMovieRatings(message.title)
            .then(ratings => {
                console.log("Sending ratings back: ", ratings);
                sendResponse({success: true, ratings: ratings });
            })
            .catch(error => {
                console.error("Error in fetchMovieRatings:", error);
                sendResponse({success: false, error: error.message});
            });

        return true;
    }
})
