export interface ApiError {
  error: string
}

export interface MovieDetails {
  Title: string
  Year: string
  Rated: string
  Runtime: string
  Genre: string
  Director: string
  Actors: string
  Plot: string
  imdbRating: string
  imdbVotes: string
  Poster: string
}

export interface WeatherDetails {
  name: string
  sys: {
    country: string
  }
  weather: {
    main: string
    description: string
    icon: string
  }[]
  main: {
    temp: number
    feels_like: number
    humidity: number
  }
  wind: {
    speed: number
  }
}
