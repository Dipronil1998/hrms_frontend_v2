import React, { createContext, useContext, useRef, useCallback } from 'react';
import globalApi from '../lib/global-api';

// Create context
const ApiCacheContext = createContext();

// Helper function to create a key from the input
const generateKey = (path, config) => {
  const key = Object.keys(config)
    .sort((a, b) => a.localeCompare(b))
    .map((k) => k + ":" + config[k].toString())
    .join("&");
  return path + key;
};

// Helper function to make the API call
const makeApiCall = async (path, config) => {
  try {
    const response = await globalApi({
      url: path,
      method: config.method || 'GET',
      data: config.body, // Axios uses `data` for request body
      params: config.params, // Axios uses `params` for query parameters
      headers: config.headers,
    });

    if (response.error) {
      console.error("API call error:", response.error);
      return null;
    }

    return response.data;
  } catch (error) {
    console.error("API call error:", error);
    return null;
  }
};

// Provider component
export const ApiCacheProvider = ({ children, defaultCacheTime = 60000 }) => {
  const cache = useRef({}); // Ref to store cached data

  // Cached API call function
  const cachedApiCall = useCallback(
    async (path, config = {}, cacheTime = defaultCacheTime, forceRefresh = false) => {
      const key = generateKey(path, config);
      const cachedEntry = cache.current[key];

      // Check if force refresh is needed or cache is invalid
      if (forceRefresh || !cachedEntry || Date.now() > cachedEntry.expiryTime) {
        const result = await makeApiCall(path, config);
        if (result) {
          // Store new value in the cache
          cache.current[key] = { value: result, expiryTime: Date.now() + cacheTime };
        }
        return result;
      } else {
        // Return cached value
        return cachedEntry.value;
      }
    },
    [defaultCacheTime]
  );

  // Invalidate specific cache entry or entire cache
  const invalidateCache = useCallback((path, config) => {
    if (path && config) {
      const key = generateKey(path, config);
      delete cache.current[key]; // Remove specific entry from cache
    } else if (path) {
      // Invalidate all keys matching the path
      Object.keys(cache.current).forEach((key) => {
        if (key.startsWith(path)) delete cache.current[key];
      });
    } else {
      cache.current = {}; // Clear entire cache
    }
  }, []);

  return (
    <ApiCacheContext.Provider value={{ cachedApiCall, invalidateCache }}>
      {children}
    </ApiCacheContext.Provider>
  );
};

// Custom hooks to use the API cache and invalidate cache
export const useCachedApiCall = () => {
  const context = useContext(ApiCacheContext);
  if (!context) {
    throw new Error('useCachedApiCall must be used within ApiCacheProvider');
  }
  return context.cachedApiCall;
};

export const useInvalidateCache = () => {
  const context = useContext(ApiCacheContext);
  if (!context) {
    throw new Error('useInvalidateCache must be used within ApiCacheProvider');
  }
  return context.invalidateCache;
};
