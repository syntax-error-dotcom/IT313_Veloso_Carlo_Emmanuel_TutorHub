import { addBooking, deleteBooking, getBookings, checkIn } from "@/services/bookingsApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useBookings() {
    return useQuery({ queryKey: ['bookings'], queryFn: getBookings, staleTime: 60_000})
}

export function useBookSession() {
    const client = useQueryClient();
    return useMutation({ mutationFn: addBooking, onSuccess: () => client.invalidateQueries({ queryKey: ['bookings'] })})
}

export function useCancelBooking() {
    const client = useQueryClient();
    return useMutation({ mutationFn: deleteBooking, onSuccess: () => client.invalidateQueries({ queryKey: ['bookings'] })})

}

export function useCheckIn() {
    const client = useQueryClient();
    return useMutation({ mutationFn: checkIn, onSuccess: () => client.invalidateQueries({ queryKey: ['bookings']})})
}