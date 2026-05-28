 import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function LinksPage() {
  const [links, setLinks] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    fetchLinks();
  }, []);

  // READ
  async function fetchLinks() {
    const { data, error } = await supabase
      .from("links")
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setLinks(data);
  }

  // CREATE
  async function addLink() {
  console.log("ADD BUTTON CLICKED");

  if (!title || !url) {
    alert("Missing title or url");
    return;
  }

  const { data, error } = await supabase
    .from("links")
    .insert([
      {
        title,
        url,
        description: "New link",
        category: "General",
        addedBy: "admin@callboxinc.com",
      },
    ])
    .select();

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (error) {
    alert(error.message);
    return;
  }

  setTitle("");
  setUrl("");

  fetchLinks();
}

  // UPDATE
  async function updateLink(id) {
    const { error } = await supabase
      .from("links")
      .update({
        title: "Updated Title",
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    fetchLinks();
  }

  // DELETE
  async function deleteLink(id) {
    const { error } = await supabase
      .from("links")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    fetchLinks();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Supabase CRUD</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={addLink}>
        Add Link
      </button>

      <hr />

      {links.map((link) => (
        <div
          key={link.id}
          style={{
            border: "1px solid gray",
            marginBottom: 10,
            padding: 10,
          }}
        >
          <h3>{link.title}</h3>

          <p>{link.url}</p>

          <button
            onClick={() => updateLink(link.id)}
          >
            Update
          </button>

          <button
            onClick={() => deleteLink(link.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}   