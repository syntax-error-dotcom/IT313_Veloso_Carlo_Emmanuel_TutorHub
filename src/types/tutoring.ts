export type Category = 'Programming' | 'Math' | 'Science' | 'Language' | 'Business';
export type Day = 'Mon' | 'Tue' | 'Wed' | 'Thur' | 'Fri' | 'Sat' | 'Sun';

export type TutorSession = {
    id: number;
    subject: string;
    tutor: string;
    category: Category;
    descriptions: string;
    day: Day;
    start_time: string;
    end_time: string;
    room: string;
    lat: number;
    lng: number;
    seats: number;
    color: string;
}