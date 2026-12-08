'use client';

import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';

const BookingContext = createContext(null);

const STORAGE_KEY = 'tunisia_green_bookings';

export function BookingProvider({ children }) {
  const { user } = useAuth();
  const [allBookings, setAllBookings] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const timer = setTimeout(() => {
            setAllBookings(parsed);
          }, 0);
          return () => clearTimeout(timer);
        }
      }
    } catch {
      // تجاهل أي خطأ في قراءة localStorage
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allBookings));
    } catch {
      // تجاهل أي خطأ في التخزين
    }
  }, [allBookings]);

  const bookings = useMemo(() => {
    if (!user) return [];

    return allBookings.filter((item) => {
      const ownerEmail = item.userEmail || null;
      const ownerName = item.userName || null;

      if (!ownerEmail && !ownerName) {
        return user.name ? item.customerName === user.name : false;
      }

      return (
        (user.email && ownerEmail === user.email) ||
        (user.name && ownerName === user.name)
      );
    });
  }, [allBookings, user]);

  const addBooking = (booking) => {
    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      userEmail: user?.email || null,
      userName: user?.name || booking.customerName || null,
      ...booking,
    };
    setAllBookings((prev) => [newItem, ...prev]);
    return newItem;
  };

  const cancelBooking = (id) => {
    setAllBookings((prev) => prev.filter((item) => item.id !== id));
  };

  const clearBookings = () => {
    if (!user) return;
    setAllBookings((prev) =>
      prev.filter((item) => {
        const ownerEmail = item.userEmail || null;
        const ownerName = item.userName || null;

        if (!ownerEmail && !ownerName) {
          return user.name ? item.customerName !== user.name : true;
        }

        const belongsToCurrentUser =
          (user.email && ownerEmail === user.email) ||
          (user.name && ownerName === user.name);

        return !belongsToCurrentUser;
      })
    );
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        allBookings,
        addBooking,
        cancelBooking,
        clearBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  return useContext(BookingContext);
}