import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

export default function usePolling(thunk, delay) {
  const dispatch = useDispatch();

  useEffect(() => {
    let request = dispatch(thunk());
    const timer = setInterval(() => {
      request.abort();
      request = dispatch(thunk());
    }, delay);

    return () => {
      clearInterval(timer);
      request.abort();
    };
  }, [dispatch, thunk, delay]);
}
