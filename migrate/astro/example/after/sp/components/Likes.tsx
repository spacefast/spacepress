"use client";
import { useState } from "react";

export function Likes({ initial }: { initial: number }) {
  const [likes, setLikes] = useState(initial);
  return <button type="button" onClick={() => setLikes(likes + 1)}>♥ {likes}</button>;
}
