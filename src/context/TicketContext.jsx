import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storageService } from '../services/storage';

const TicketContext = createContext();

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) throw new Error("useTickets must be used within a TicketProvider");
  return context;
};

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await storageService.getTickets();
      setTickets(data);
    } catch (err) {
      setError('Failed to fetch tickets');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const addTicket = async (ticketData) => {
    setLoading(true);
    setError(null);
    try {
      const newTicket = {
        ...ticketData,
        id: Date.now().toString(),
        status: 'Open',
        createdAt: new Date().toISOString(),
        comments: []
      };
      
      const currentTickets = await storageService.getTickets();
      const updatedTickets = [...currentTickets, newTicket];
      
      await storageService.saveTickets(updatedTickets);
      setTickets(updatedTickets);
      return newTicket;
    } catch (err) {
      setError('Failed to add ticket');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTicketStatus = async (ticketId, newStatus) => {
    setLoading(true);
    try {
      const updatedTickets = tickets.map(t => 
        t.id === ticketId ? { ...t, status: newStatus, updatedAt: new Date().toISOString() } : t
      );
      
      await storageService.saveTickets(updatedTickets);
      setTickets(updatedTickets);
    } catch (err) {
      setError('Failed to update ticket status');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const addComment = async (ticketId, user, message) => {
    setLoading(true);
    try {
      const newComment = {
        id: Date.now().toString(),
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        message,
        createdAt: new Date().toISOString()
      };

      const updatedTickets = tickets.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            comments: [...(t.comments || []), newComment],
            updatedAt: new Date().toISOString()
          };
        }
        return t;
      });

      await storageService.saveTickets(updatedTickets);
      setTickets(updatedTickets);
    } catch (err) {
      setError('Failed to add comment');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    tickets,
    loading,
    error,
    fetchTickets,
    addTicket,
    updateTicketStatus,
    addComment
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};
