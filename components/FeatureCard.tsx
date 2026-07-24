type Props = {
  icon: string;
  title: string;
  desc: string;
};

export default function FeatureCard({
  icon,
  title,
  desc,
}: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg transition duration-300 hover:-translate-y-4 hover:border-blue-500/30 hover:bg-white/10 hover:shadow-2xl hover:shadow-blue-500/20">

      <div className="text-6xl">
        {icon}
      </div>

      <h2 className="mt-6 text-3xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-4 text-lg leading-8 text-gray-400">
        {desc}
      </p>

    </div>
  );
}