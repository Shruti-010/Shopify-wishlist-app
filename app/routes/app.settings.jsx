import "../styles/settings.css"
import { useLoaderData, Form } from "react-router";
import db from "../db.server";

// Loader
export const loader = async () => {
  let settings = await db.settings.findFirst();  // to fetch the data from db when page reload

  return settings;
}

// Action
export const action = async ({ request }) => {
  const formData = await request.formData();
  const settings = Object.fromEntries(formData);

  // upadate database
  await db.settings.upsert({
    where: { name: settings.name },
    update: {
      description: settings.description
    },
    create: {
      name: settings.name,
      description: settings.description
    }
  });
  return settings;
}

export default function SettingsPage({ }) {
  const data = useLoaderData();

  return (
    <s-page heading="Settings">
      <Form method="post">
        <s-section>
          <div className="settings-grid">
            {/* Left */}
            <div className="settings-text">
              <s-text variant="headingXl">Settings</s-text>
              <s-text>
                Update app settings and preferences.
              </s-text>
            </div>

            {/* Right */}
            <s-card>
              <div className="form-stack">
                <s-text-field label="App Name" name="name" defaultValue={data?.name}></s-text-field>
                <s-text-field label="Description" name="description" defaultValue={data?.description}></s-text-field>
                <s-button variant="primary" type="submit">Submit</s-button>
              </div>
            </s-card>
          </div>
        </s-section>
      </Form>
    </s-page>
  );
}