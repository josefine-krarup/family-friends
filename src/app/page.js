import Button_search from "../components/Button";
import BreedList from "../components/BreedList";
import { Suspense } from "react";

export default function Page({ searchParams }) {
  return (
    <div>
      <Button_search />
      <div className="grid grid-cols-2 ">
        <Suspense fallback={<div>Loading dogs...</div>}>
          <BreedList searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
