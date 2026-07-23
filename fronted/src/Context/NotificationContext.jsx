import { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {

    const [notifications, setNotifications] = useState([]);

    // Add Notification
    const addNotification = (notification) => {

        const newNotification = {
            id: Date.now(),
            title: notification.title,
            message: notification.message,
            type: notification.type || "info",
            receiver: notification.receiver || "all",
            isRead: false,
            createdAt: new Date().toLocaleString()
        };

        setNotifications((prev) => [newNotification, ...prev]);
    };

    // Mark as Read
    const markAsRead = (id) => {

        setNotifications((prev) =>
            prev.map((notification) =>
                notification.id === id
                    ? { ...notification, isRead: true }
                    : notification
            )
        );

    };

    // Delete Notification
    const deleteNotification = (id) => {

        setNotifications((prev) =>
            prev.filter((notification) => notification.id !== id)
        );

    };

    // Clear All
    const clearNotifications = () => {

        setNotifications([]);

    };

    return (

        <NotificationContext.Provider
            value={{
                notifications,
                addNotification,
                markAsRead,
                deleteNotification,
                clearNotifications
            }}
        >
            {children}
        </NotificationContext.Provider>

    );

};

export const useNotification = () => useContext(NotificationContext);