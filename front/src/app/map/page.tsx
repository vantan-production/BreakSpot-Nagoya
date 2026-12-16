"use client";
import Header from "../../../components/layout/header";
import Navbar from "../../../components/layout/navbar";
import GoogleMapComponent from "../../../components/features/google-map";
import { useState } from "react";

export default function Map() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMapIntercepted, setIsMapIntercepted] = useState(false);

  return (
    <div className="bg-beige w-full h-(--app-height) flex flex-col pb-[calc(var(--app-safe-bottom)+56px)]">
      <Header
        getGenreTab={false}
        getLanguage={true}
        getSearch={true}
        getBackButton={false}
        onSearch={setSearchQuery}
      />
      <div className="-mt-4 min-h-0 flex-1">
        <GoogleMapComponent
          className="h-full w-full"
          searchQuery={searchQuery}
          onMapIntercepted={() => setIsMapIntercepted(true)}
        />
      </div>
      <Navbar />
    </div>
  );
}
