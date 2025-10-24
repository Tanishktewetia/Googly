import express from "express";
import supabase from "../config/supabase.js";

const router = express.Router();

// Get all stats
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("gallery_stats")
      .select("*")
      .order("order_position", { ascending: true });

    if (error) {
      console.error("Supabase error:", error);
      return res.status(400).json({ error: error.message });
    }

    res.json(data || []);
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// Get single stat
router.get("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("gallery_stats")
      .select("*")
      .eq("id", req.params.id)
      .single();

    if (error) {
      return res.status(404).json({ error: "Stat not found" });
    }

    res.json(data);
  } catch (error) {
    console.error("Error fetching stat:", error);
    res.status(500).json({ error: "Failed to fetch stat" });
  }
});

// Create new stat
router.post("/", async (req, res) => {
  try {
    const { number, label, icon, order_position } = req.body;

    if (!number || !label) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const { data, error } = await supabase
      .from("gallery_stats")
      .insert([{ number, label, icon: icon || "Camera", order_position: order_position || 0 }])
      .select();

    if (error) {
      console.error("Supabase error:", error);
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json(data[0]);
  } catch (error) {
    console.error("Error creating stat:", error);
    res.status(500).json({ error: "Failed to create stat" });
  }
});

// Update stat
router.put("/:id", async (req, res) => {
  try {
    const { number, label, icon, order_position } = req.body;

    const { data, error } = await supabase
      .from("gallery_stats")
      .update({ number, label, icon: icon || "Camera", order_position: order_position || 0 })
      .eq("id", req.params.id)
      .select();

    if (error) {
      console.error("Supabase error:", error);
      return res.status(400).json({ error: error.message });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({ error: "Stat not found" });
    }

    res.json(data[0]);
  } catch (error) {
    console.error("Error updating stat:", error);
    res.status(500).json({ error: "Failed to update stat" });
  }
});

// Delete stat
router.delete("/:id", async (req, res) => {
  try {
    const { error } = await supabase
      .from("gallery_stats")
      .delete()
      .eq("id", req.params.id);

    if (error) {
      console.error("Supabase error:", error);
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: "Stat deleted successfully" });
  } catch (error) {
    console.error("Error deleting stat:", error);
    res.status(500).json({ error: "Failed to delete stat" });
  }
});

export default router;
