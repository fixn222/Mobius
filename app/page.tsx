"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, SendHorizonal } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
const page = () => {
  const notes = [
    "Use B-tree indexes on foreign keys in PostgreSQL to eliminate sequential table scans.",
    "Always validate incoming webhook payloads with HMAC SHA-256 signatures before processing.",
    "Cosine similarity measures the angle between two vectors, ignoring their magnitude.",
    "Keep React Server Components pure and push interactive state down into small client islands.",
    "When running local LLMs on 8GB RAM, stick to 4-bit quantized models under 4B parameters.",
    "In Arch Linux, use pacman -Syu carefully and check Btrfs snapshots before kernel upgrades.",
  ];

  const [open, setOpen] = useState(false);
  return (
    <main className="w-screen h-screen bg-black">
      <section className="flex justify-between p-3 mx-3 my-3">
        <p className="font-bold text-3xl text-white">Sementic Search Engine</p>
        <Button variant={"default"} onClick={() => setOpen(true)}>
          <Plus /> {"Create Note"}
        </Button>
      </section>

      <section className="flex flex-col items-center justify-center mt-5 px-4">
        {notes.map((note) => (
          <Card
            key={note}
            className="w-full max-w-[600px] my-3 bg-green-800/5 text-white border-2 border-green-400"
          >
            <CardContent>{note}</CardContent>
          </Card>
        ))}
      </section>

      <section className="flex w-screen justify-center items-center">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger></DialogTrigger>
          <DialogContent className={"bg-black text-white"}>
            <DialogHeader>
              <DialogTitle>Are you absolutely sure?</DialogTitle>
              <DialogDescription>
                This action cannot be undone. This will permanently delete your
                account and remove your data from our servers.
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col py-3">
              <form>
                <Textarea placeholder="enter your new note here" />
              </form>
              <Button className={"mt-3"} variant={"default"}>
                Create Note
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </section>

      <section className="flex flex-row items-center px-5 py-5 justify-center ">
        <form>
          <Input placeholder="Ask anything?" className="w-[600px] text-white" />
        </form>
        <Button variant={"secondary"} className={"mx-5"}>
          <SendHorizonal />
        </Button>
      </section>
    </main>
  );
};

export default page;
