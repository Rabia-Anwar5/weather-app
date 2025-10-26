export interface WeatherData {
    name: string;
    sys: {
        country: string;
    };
    main: {
        temp: number;
        humidity: number;
    };
    weather: {
        description: string;
        icon: string;
    }[];
    wind: {
        speed: number;
    };
}
export default interface WeatherCardProps {
    weather: WeatherData;
}
 export interface ErrorMessageProps {
  message: string;
}
export default interface SearchBarProps {
    onSearch: (city: string) => void;
}



