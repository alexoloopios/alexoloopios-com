export type Demo = {
  title: string;
  description: string;
  audioUrl: string;
  duration: string;
  date: string;
};

export const demos: Demo[] = [
  {
    title: "Quillville quick access toolkit demo",
    description:
      "A demo of my unreleased Quillville quick access toolkit prototype, which I was working on a few months ago. This is not the official QUILLVille Jeff Bishop released recently. My prototype installs and updates QUILL apps, and works like a mini Leasey without being restricted to JAWS.",
    audioUrl: "/audio/quillville-quick-access-toolkit-demo.mp3",
    duration: "6 minutes 56 seconds",
    date: "2026-12-30",
  },
];
