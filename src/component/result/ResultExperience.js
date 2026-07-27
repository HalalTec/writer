import { useEffect, useState } from "react";
import Section01Mirror from "./Section01Mirror";
import Section02Noticed from "./Section02Noticed";
import Section03Glance from "./Section03Glance";
import Section05PatternRooms from "./Section05PatternRooms";
import Section06QuietCost from "./Section06QuietCost";
import Section07HiddenValue from "./Section07HiddenValue";
import Section08OpensUp from "./Section08OpensUp";
import Section09StoryCarousel from "./Section09StoryCarousel";
import ShareModal from "../ShareModal";
import { markSharePrompted, wasSharePrompted } from "../../utils/referral";
import { getVisitorName } from "./experienceUtils";

/* The cinematic results experience. Sections are numbered to match the
   design files; later sections slot in as their designs arrive. */
export default function ResultExperience({ interpretation, scores, contactEmail = "" }) {
  const name = getVisitorName();
  const [shareOpen, setShareOpen] = useState(false);
  const pattern = interpretation.your_pattern;
  const suggestion = interpretation.what_this_pattern_suggests;
  const snapshot = interpretation.profile_snapshot;

  /* Referral prompt: once per session, after the reader has had time to
     take in their pattern. */
  useEffect(() => {
    if (wasSharePrompted()) return;
    const timer = setTimeout(() => {
      markSharePrompted();
      setShareOpen(true);
    }, 30000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#050505]">
      <Section01Mirror
        name={name}
        subline={snapshot?.opening_observation.body.join(" ") || pattern.summary?.join(" ") || ""}
      />
      {snapshot?.realizations && (
        <Section02Noticed
          title={snapshot.realizations.title}
          cards={snapshot.realizations.cards}
        />
      )}
      <Section03Glance snapshot={snapshot?.at_a_glance} scores={scores} />
      <Section05PatternRooms title={suggestion.title} expanded={suggestion.expanded} />
      <Section06QuietCost points={interpretation.what_may_be_quietly_costing_you.points} />
      <Section07HiddenValue points={interpretation.where_hidden_value_may_be_sitting.points} />
      <Section08OpensUp points={interpretation.what_this_may_open_up.points} />
      <Section09StoryCarousel />

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        resultHeading={pattern.value}
        contactEmail={contactEmail}
      />
    </div>
  );
}
