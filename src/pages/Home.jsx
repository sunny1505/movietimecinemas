import { useState } from "react";
import BannerSlider from "../components/BannerSlider";
import Tabs from "../components/MovieTabs";
export default function Home() {
  const [tab, setTab] = useState("Now Showing");
  const tabList = ["Now Showing", "Coming Soon"];
  return (
    <>
      <BannerSlider />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <Tabs
          tabs={tabList}
          currentTab={tab}
          onChange={setTab}
        />
        {/* Demo content */}
        <div className="mt-6 text-lg font-semibold">
          {tab === "Now Showing"
            ? "🎬 Now Showing Movies"
            : "🍿 Coming Soon Movies"}
        </div>
      </div>
    </>
  );
}
