// hooks/useInIframe.ts
import { useEffect, useState } from 'react';

const useInIframe = (): boolean => {
    const [inIframe, setInIframe] = useState(false);

    useEffect(() => {
        if (window.self !== window.top) {
            setInIframe(true);
        }
    }, []);

    return inIframe;
};

export default useInIframe;