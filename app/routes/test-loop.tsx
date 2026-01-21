import { Link, useLoaderData } from "react-router";

// Simulating a loader that might be slow or problematic? 
// For now just standard response.
export const loader = async () => {
    console.log("Test Loop Loader: Revalidating...");
    return {
        timestamp: new Date().toISOString(),
        message: "If this timestamp updates, the loader re-ran."
    };
};

export default function TestLoop() {
    const data = useLoaderData<typeof loader>();

    return (
        <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.4", padding: "20px" }}>
            <h1>Loop Reproduction Test Route</h1>

            <div style={{ padding: "20px", background: "#eee", margin: "20px 0", borderRadius: "8px" }}>
                <p><strong>Loader Timestamp:</strong> {data?.timestamp}</p>
                <p>{data?.message}</p>
            </div>

            <p>
                Instructions:<br />
                1. Click the "Go to Bottom" anchor below.<br />
                2. Observe the URL changes to include #bottom.<br />
                3. Click "Back" in your browser.<br />
                4. If the loader re-runs (timestamp updates), revalidation happened.<br />
                5. If the Infinite Loop theory is correct AND `shouldRevalidate` is missing, you might see issues here (depending on root behavior).
            </p>

            <div style={{ height: "150vh", background: "linear-gradient(to bottom, #fff, #ddd)", border: "1px dashed #999" }}>
                Scroll spacer...
            </div>

            <div id="bottom" style={{ padding: "20px", background: "#f9f9f9", border: "2px solid red" }}>
                <h2>Bottom Section</h2>
                <p>You are here.</p>

                {/* Using standard <a> tag as requested to reproduce issue */}
                <a href="#bottom" style={{ marginRight: "20px", color: "red", fontWeight: "bold" }}>
                    [Native &lt;a&gt;] Link to #bottom
                </a>

                <Link to="#bottom" style={{ marginRight: "20px", color: "green", fontWeight: "bold" }}>
                    [Remix &lt;Link&gt;] Link to #bottom
                </Link>
            </div>
        </div>
    );
}
