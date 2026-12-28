export type RootStackParamList = {
  Tabs: undefined;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};

export type TabParamList = {
  Sessions: undefined;
  'My Bookings': undefined;
  Profile: undefined;
};

export type AuthStackParamList = {
  Login: undefined; 
  Register: undefined
};