import { useCallback } from "react";
import { useGalaxyStore } from "@/store/galaxyStore";
import { deedsApi } from "@/lib/api/deedsApi";
import { galaxyApi } from "@/lib/api/galaxyApi";
import type { Deed, DeedCategory } from "@/lib/utils/starColorMap";

export function useGalaxy(userId?: string) {
  const { deeds, isLoading, error, setDeeds, addDeed, removeDeed, setLoading, setError } =
    useGalaxyStore();

  const loadDeeds = useCallback(
    async (id: string) => {
      setLoading(true);
      try {
        const userDeeds = await deedsApi.getUserDeeds(id);
        setDeeds(userDeeds);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load deeds");
      } finally {
        setLoading(false);
      }
    },
    [setDeeds, setLoading, setError]
  );

  const addNewDeed = useCallback(
    async (deed: Omit<Deed, "id" | "createdAt">) => {
      setLoading(true);
      try {
        const newDeed = await deedsApi.createDeed(deed);
        addDeed(newDeed);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to create deed");
      } finally {
        setLoading(false);
      }
    },
    [addDeed, setLoading, setError]
  );

  const deleteDeed = useCallback(
    async (deedId: string) => {
      setLoading(true);
      try {
        await deedsApi.deleteDeed(deedId);
        removeDeed(deedId);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to delete deed");
      } finally {
        setLoading(false);
      }
    },
    [removeDeed, setLoading, setError]
  );

  const getDeedsByCategory = useCallback(
    async (category: DeedCategory, id: string) => {
      setLoading(true);
      try {
        const categoryDeeds = await deedsApi.getDeedsByCategory(id, category);
        return categoryDeeds;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load deeds");
        return [];
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError]
  );

  const generateStar = useCallback(
    async (deedData: any, id: string) => {
      try {
        const starData = await galaxyApi.generateStar(id, deedData);
        return starData;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to generate star");
        return null;
      }
    },
    [setError]
  );

  return {
    deeds,
    isLoading,
    error,
    loadDeeds,
    addNewDeed,
    deleteDeed,
    getDeedsByCategory,
    generateStar,
  };
}
