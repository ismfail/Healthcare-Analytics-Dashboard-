import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as { question?: string; facility?: string };
  const question = (body.question ?? "").toLowerCase();
  const facility = body.facility === "all" ? "the network" : body.facility ?? "the selected facility";

  if (question.includes("occupancy") || question.includes("april")) {
    return NextResponse.json({
      answer: `Occupancy fell because ${facility} had fewer admissions while discharge volume rose. The biggest contributors were Cedar House prior-authorization delays and Ridgeview detox staffing limits.`,
      evidence: ["April admissions dropped at Ridgeview and Cedar House.", "Cedar House discharges spiked while Medicaid authorization defects increased.", "Billing lag rose where discharge summaries were completed late."],
      nextActions: ["Review referral leakage by source.", "Audit Medicaid prior-authorization packet defects.", "Add a staffing-sensitive intake alert for detox."],
      confidence: "High"
    });
  }

  if (question.includes("billing") || question.includes("delay") || question.includes("worst")) {
    return NextResponse.json({
      answer: "Cedar House has the worst billing delay. The pattern is concentrated in Medicaid claims with missing prior authorization or level-of-care documentation.",
      evidence: ["Cedar House has the highest average lag days.", "The oldest AR examples are Medicaid residential claims.", "Denial reasons cluster around authorization and medical necessity."],
      nextActions: ["Work claims over 30 days in AR first.", "Add discharge-summary completeness checks.", "Track denial reasons by reviewer."],
      confidence: "High"
    });
  }

  if (question.includes("payer") || question.includes("denial")) {
    return NextResponse.json({
      answer: "Medicaid is the payer segment driving the most denial risk. It is a major revenue source and has the highest denial rate in this mock data.",
      evidence: ["Medicaid has the largest claim count.", "Authorization and documentation defects are repeated denial reasons.", "Self-pay denial risk is low but not large enough to offset Medicaid delays."],
      nextActions: ["Create a Medicaid pre-bill checklist.", "Separate authorization defects from clinical documentation defects.", "Review top denial reasons weekly."],
      confidence: "High"
    });
  }

  return NextResponse.json({
    answer: "The largest risks are revenue-cycle drag at Cedar House, lingering Ridgeview documentation lag, and Medicaid denial exposure. Census is recovering, but cash timing is still exposed.",
    evidence: ["Cedar House has elevated billing lag.", "Ridgeview has a documentation backlog after detox discharges.", "Medicaid denials remain above target."],
    nextActions: ["Prioritize high-dollar denied claims.", "Compare discharge dates with claim submission dates.", "Keep census focus on sites below 85% occupancy."],
    confidence: "Medium"
  });
}
