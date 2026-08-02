import { useEffect, useRef } from 'react';
import { useScene } from '../context/SceneContext';

/**
 * useDocumentMeta — Dynamic Meta Tags & Virtual Routing (History API)
 */

const ROOM_META = {
    null: {
        path: '/',
        title: 'Md Yusuf — Full Stack Software Engineer',
        description: 'Portfolio of Md Yusuf, an aspiring software engineer specializing in Java, Spring Boot, React.js, and MERN stack applications.',
    },
    about: {
        path: '/about',
        title: 'About Me — Md Yusuf Portfolio',
        description: 'Learn about Md Yusuf — a full-stack developer focused on building scalable web applications, REST APIs, and inclusive UI systems.',
    },
    gallery: {
        path: '/gallery',
        title: 'Gallery & Projects — Md Yusuf Portfolio',
        description: 'Browse the interactive 3D gallery of projects built by Md Yusuf, including OmniServe, Karigar, and AI Sentiment Analysis.',
    },
    studio: {
        path: '/studio',
        title: 'The Studio — Md Yusuf Portfolio',
        description: 'Explore Md Yusuf\'s tech stack, development experiences, and full-stack projects displayed in an interactive 3D space.',
    },
    contact: {
        path: '/contact',
        title: 'Contact — Md Yusuf Portfolio',
        description: 'Get in touch with Md Yusuf. Find GitHub, LinkedIn, and email contacts in this interactive 3D contact room.',
    },
};

const PATH_TO_ROOM = {
    '/': null,
    '/about': 'about',
    '/gallery': 'gallery',
    '/studio': 'studio',
    '/contact': 'contact',
};

export function getInitialRoomFromUrl() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    return PATH_TO_ROOM[path] !== undefined ? PATH_TO_ROOM[path] : null;
}

export function useDocumentMeta() {
    const { currentRoom, teleportTo } = useScene();
    const isHandlingPopState = useRef(false);
    const lastPushedRoom = useRef(undefined);

    useEffect(() => {
        const roomKey = currentRoom === null ? 'null' : currentRoom;
        const meta = ROOM_META[roomKey] || ROOM_META['null'];

        document.title = meta.title;

        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', meta.description);
        }

        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', meta.title);

        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', meta.description);

        if (!isHandlingPopState.current && lastPushedRoom.current !== currentRoom) {
            if (lastPushedRoom.current === undefined) {
                window.history.replaceState({ room: currentRoom }, '', meta.path);
            } else {
                window.history.pushState({ room: currentRoom }, '', meta.path);
            }
            lastPushedRoom.current = currentRoom;
        }
        isHandlingPopState.current = false;
    }, [currentRoom]);

    useEffect(() => {
        const handlePopState = (e) => {
            const room = e.state ? e.state.room : null;
            if (room !== undefined) {
                isHandlingPopState.current = true;
                lastPushedRoom.current = room;
                teleportTo(room);
            }
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [teleportTo]);
}
