import { useEffect, useMemo, useState } from "react";
import { Layout } from "@/components/Layout";
import { CodeBlock } from "@/components/CodeBlock";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Box, Cpu, Layers, Wrench, Code2, Sparkles, ChevronRight } from "lucide-react";

/* ----------------------------- Doc data model ----------------------------- */

interface DocSection {
  id: string;
  title: string;
  icon?: any;
  body: React.ReactNode;
  text: string; // for search
}

interface DocGroup {
  title: string;
  icon: any;
  sections: DocSection[];
}

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block text-[10px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded bg-primary/15 text-primary border border-primary/20 mr-1.5">
    {children}
  </span>
);

const Note = ({ children }: { children: React.ReactNode }) => (
  <div className="my-4 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm flex gap-3">
    <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
    <div>{children}</div>
  </div>
);

const PropTable = ({ rows }: { rows: { name: string; type: string; desc: string }[] }) => (
  <div className="my-4 overflow-x-auto rounded-lg border border-border/50">
    <table className="w-full text-sm">
      <thead className="bg-surface-elevated">
        <tr className="text-left">
          <th className="px-4 py-2.5 font-semibold">Property</th>
          <th className="px-4 py-2.5 font-semibold">Type</th>
          <th className="px-4 py-2.5 font-semibold">Description</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className="border-t border-border/40">
            <td className="px-4 py-2.5 font-mono text-primary">{r.name}</td>
            <td className="px-4 py-2.5 font-mono text-muted-foreground">{r.type}</td>
            <td className="px-4 py-2.5 text-muted-foreground">{r.desc}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Sig = ({ children }: { children: React.ReactNode }) => (
  <h4 className="mt-6 mb-2 font-mono text-base text-foreground/95 flex items-center gap-2 flex-wrap">
    {children}
  </h4>
);

/* -------------------------------- Sections -------------------------------- */

const groups: DocGroup[] = [
  {
    title: "Getting Started",
    icon: BookOpen,
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        text: "Nebrix uses Lua 5.4 as its scripting language case-insensitive properties",
        body: (
          <>
            <p>Nebrix uses <strong>Lua 5.4</strong> as its scripting language. This API is designed to feel familiar to developers from other game engines while providing powerful features for creating 3D games.</p>
            <div className="flex flex-wrap gap-2 my-3">
              <Tag>Lua 5.4</Tag>
              <Tag>API v1.0</Tag>
              <Tag>Case-insensitive properties</Tag>
            </div>
            <Note>All property names are case-insensitive — <code>Position</code> and <code>position</code> both work.</Note>
          </>
        ),
      },
      {
        id: "quick-start",
        title: "Quick Start",
        text: "create a red part Instance.new Vector3 Color3 onUpdate",
        body: (
          <>
            <p>Here's a simple example to get you started:</p>
            <CodeBlock code={`-- Create a red part
local part = Instance.new("Part", workspace)
part.Position = Vector3.new(0, 10, 0)
part.Color = Color3.fromRGB(255, 0, 0)
part.Size = Vector3.new(4, 1, 2)

-- Add physics
part.Anchored = false
part:ApplyImpulse(Vector3.new(0, 50, 0))

-- Update loop (called every frame)
function onUpdate(dt)
    part:Rotate(Vector3.new(0, 1, 0))
end`} />
          </>
        ),
      },
    ],
  },
  {
    title: "Data Types",
    icon: Box,
    sections: [
      {
        id: "vector3",
        title: "Vector3",
        text: "Vector3.new x y z zero one",
        body: (
          <>
            <p>Represents a 3D vector with X, Y, and Z components.</p>
            <Sig><span className="text-primary">Vector3.new</span>(x, y, z) → Vector3</Sig>
            <p className="text-sm text-muted-foreground">Creates a new Vector3. All parameters default to 0.</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground my-2 space-y-1">
              <li><code>x</code> — The X component</li>
              <li><code>y</code> — The Y component</li>
              <li><code>z</code> — The Z component</li>
            </ul>
            <CodeBlock code={`local position = Vector3.new(10, 5, 0)
local up = Vector3.new(0, 1, 0)`} />
            <h4 className="mt-6 mb-2 font-semibold">Constants</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><code>Vector3.zero</code> — Shorthand for <code>Vector3.new(0, 0, 0)</code></li>
              <li><code>Vector3.one</code> — Shorthand for <code>Vector3.new(1, 1, 1)</code></li>
            </ul>
            <h4 className="mt-6 mb-2 font-semibold">Properties</h4>
            <PropTable rows={[
              { name: "X or x", type: "number", desc: "The X component" },
              { name: "Y or y", type: "number", desc: "The Y component" },
              { name: "Z or z", type: "number", desc: "The Z component" },
            ]} />
          </>
        ),
      },
      {
        id: "vector2",
        title: "Vector2",
        text: "Vector2.new GUI positioning sizing",
        body: (
          <>
            <p>Represents a 2D vector with X and Y components. Used for GUI positioning and sizing.</p>
            <Sig><span className="text-primary">Vector2.new</span>(x, y) → Vector2</Sig>
            <CodeBlock code={`local guiPos = Vector2.new(100, 50)`} />
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 mt-3">
              <li><code>Vector2.zero</code> — Equals <code>Vector2.new(0, 0)</code></li>
              <li><code>Vector2.one</code> — Equals <code>Vector2.new(1, 1)</code></li>
            </ul>
          </>
        ),
      },
      {
        id: "color3",
        title: "Color3",
        text: "Color3.new fromRGB fromHSV r g b",
        body: (
          <>
            <p>Represents an RGB color with values from 0 to 1 (or 0–255 with <code>fromRGB</code>).</p>
            <Sig><span className="text-primary">Color3.new</span>(r, g, b) → Color3</Sig>
            <p className="text-sm text-muted-foreground">Creates a Color3 with normalized values (0 to 1).</p>
            <CodeBlock code={`local white = Color3.new(1, 1, 1)
local black = Color3.new(0, 0, 0)`} />
            <Sig><span className="text-primary">Color3.fromRGB</span>(r, g, b) → Color3</Sig>
            <p className="text-sm text-muted-foreground">Creates a Color3 from 0–255 values.</p>
            <CodeBlock code={`local red = Color3.fromRGB(255, 0, 0)
local blue = Color3.fromRGB(0, 100, 255)`} />
            <Sig><span className="text-primary">Color3.fromHSV</span>(h, s, v) → Color3</Sig>
            <p className="text-sm text-muted-foreground">Creates a Color3 from HSV values (all 0–1).</p>
            <CodeBlock code={`local cyan = Color3.fromHSV(0.5, 1, 1)`} />
            <h4 className="mt-6 mb-2 font-semibold">Properties</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><code>R or r</code> — Red component (0–1)</li>
              <li><code>G or g</code> — Green component (0–1)</li>
              <li><code>B or b</code> — Blue component (0–1)</li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    title: "Objects",
    icon: Layers,
    sections: [
      {
        id: "instance",
        title: "Instance",
        text: "Instance.new className parent IsA FindFirstChild WaitForChild GetChildren",
        body: (
          <>
            <p>Base class for all objects in Nebrix.</p>
            <Sig><span className="text-primary">Instance.new</span>(className, parent?) → Instance</Sig>
            <p className="text-sm text-muted-foreground">Creates a new instance of the specified type.</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground my-2 space-y-1">
              <li><code>className</code> — "Part", "Sphere", "Cylinder", "Wedge", "Model", "Folder", "Script", "Frame", "TextLabel", "TextButton"</li>
              <li><code>parent</code> — Optional parent object</li>
            </ul>
            <CodeBlock code={`local part = Instance.new("Part", workspace)
local model = Instance.new("Model", workspace)
local frame = Instance.new("Frame", game.PlayerGui)`} />

            <h4 className="mt-6 mb-2 font-semibold">Properties</h4>
            <PropTable rows={[
              { name: "Name", type: "string", desc: "The name of the instance" },
              { name: "Parent", type: "Instance", desc: "The parent object" },
              { name: "ClassName", type: "string", desc: "The type of the instance (read-only)" },
            ]} />

            <h4 className="mt-6 mb-2 font-semibold">Methods</h4>
            <Sig>:<span className="text-primary">IsA</span>(className) → boolean</Sig>
            <CodeBlock code={`if part:IsA("Part") then
    print("This is a part!")
end`} />
            <Sig>:<span className="text-primary">FindFirstChild</span>(name) → Instance?</Sig>
            <CodeBlock code={`local head = character:FindFirstChild("Head")`} />
            <Sig>:<span className="text-primary">WaitForChild</span>(name) → Instance?</Sig>
            <p className="text-sm text-muted-foreground">Currently same as FindFirstChild.</p>
            <Sig>:<span className="text-primary">GetChildren</span>() → {`{Instance}`}</Sig>
            <CodeBlock code={`for i, child in pairs(workspace:GetChildren()) do
    print(child.Name)
end`} />
          </>
        ),
      },
      {
        id: "part",
        title: "Part",
        text: "Part Sphere Cylinder Wedge Position Rotation Size Color Anchored CanCollide Mass Velocity ApplyImpulse ApplyForce LookAt IsGrounded",
        body: (
          <>
            <p>A 3D physical object with shape, position, and physics properties. Supported types: <code>Part</code>, <code>Sphere</code>, <code>Cylinder</code>, <code>Wedge</code>.</p>

            <h4 className="mt-6 mb-2 font-semibold">Properties</h4>
            <PropTable rows={[
              { name: "Position", type: "Vector3", desc: "World position of the part" },
              { name: "Rotation", type: "Vector3", desc: "Rotation in degrees (X, Y, Z)" },
              { name: "Size", type: "Vector3", desc: "Dimensions of the part" },
              { name: "Color", type: "Color3", desc: "The color of the part" },
              { name: "Transparency", type: "number", desc: "0 = opaque, 1 = invisible" },
              { name: "Anchored", type: "boolean", desc: "If true, physics won't move the part" },
              { name: "CanCollide", type: "boolean", desc: "Whether physics collisions occur" },
              { name: "Mass", type: "number", desc: "The mass for physics calculations" },
              { name: "Velocity", type: "Vector3", desc: "Current velocity vector" },
            ]} />
            <CodeBlock code={`local part = Instance.new("Part", workspace)
part.Position = Vector3.new(0, 10, 0)
part.Size = Vector3.new(4, 1, 2)
part.Color = Color3.fromRGB(100, 150, 255)
part.Transparency = 0.5
part.Anchored = false
part.CanCollide = true
part.Mass = 10`} />

            <h4 className="mt-8 mb-2 font-semibold">Physics Methods</h4>

            <Sig>:<span className="text-primary">SetPosition</span>(position: Vector3)</Sig>
            <CodeBlock code={`part:SetPosition(Vector3.new(10, 5, 0))`} />

            <Sig>:<span className="text-primary">Translate</span>(offset: Vector3)</Sig>
            <CodeBlock code={`part:Translate(Vector3.new(0, 5, 0))`} />

            <Sig>:<span className="text-primary">SetRotation</span>(rotation: Vector3)</Sig>
            <CodeBlock code={`part:SetRotation(Vector3.new(0, 45, 0))`} />

            <Sig>:<span className="text-primary">LookAt</span>(position: Vector3)</Sig>
            <CodeBlock code={`part:LookAt(Vector3.new(10, 0, 10))`} />

            <Sig>:<span className="text-primary">ApplyImpulse</span>(impulse: Vector3)</Sig>
            <p className="text-sm text-muted-foreground">Applies an instant impulse (impulse / mass = velocity change).</p>
            <CodeBlock code={`part:ApplyImpulse(Vector3.new(0, 100, 0))`} />

            <Sig>:<span className="text-primary">ApplyForce</span>(force: Vector3)</Sig>
            <p className="text-sm text-muted-foreground">Applies continuous force over time. Best called inside <code>onUpdate</code>.</p>
            <CodeBlock code={`function onUpdate(dt)
    part:ApplyForce(Vector3.new(0, 50, 0))
end`} />

            <Sig>:<span className="text-primary">AddVelocity</span>(velocity: Vector3)</Sig>
            <CodeBlock code={`part:AddVelocity(Vector3.new(5, 0, 0))`} />

            <Sig>:<span className="text-primary">GetVelocity</span>() → Vector3</Sig>
            <CodeBlock code={`local vel = part:GetVelocity()
print("Speed:", vel.Y)`} />

            <Sig>:<span className="text-primary">IsGrounded</span>() → boolean</Sig>
            <CodeBlock code={`if part:IsGrounded() then
    print("On ground!")
end`} />

            <Sig>:<span className="text-primary">GetForwardVector</span>() → Vector3</Sig>
            <CodeBlock code={`local forward = part:GetForwardVector()
part:Translate(forward)`} />

            <Sig>:<span className="text-primary">GetUpVector</span>() → Vector3</Sig>
            <p className="text-sm text-muted-foreground">Returns the up direction vector (always 0, 1, 0).</p>
          </>
        ),
      },
      {
        id: "model-folder",
        title: "Model & Folder",
        text: "Model Folder containers hierarchy",
        body: (
          <>
            <p>Containers for organizing multiple objects in the game hierarchy.</p>
            <CodeBlock code={`local car = Instance.new("Model", workspace)
car.Name = "Car"

local body = Instance.new("Part", car)
body.Name = "Body"
body.Size = Vector3.new(4, 2, 6)

local wheel = Instance.new("Cylinder", car)
wheel.Name = "Wheel"`} />
          </>
        ),
      },
      {
        id: "gui-elements",
        title: "GUI Elements",
        text: "Frame TextLabel TextButton Clicked BackgroundColor3 Visible",
        body: (
          <>
            <p>Create in-game user interfaces with <code>Frame</code>, <code>TextLabel</code>, and <code>TextButton</code>.</p>

            <h4 className="mt-6 mb-2 font-semibold">Frame</h4>
            <CodeBlock code={`local frame = Instance.new("Frame", game.PlayerGui)
frame.Size = Vector2.new(200, 100)
frame.Position = Vector2.new(50, 50)
frame.BackgroundColor3 = Color3.fromRGB(50, 50, 50)`} />

            <h4 className="mt-6 mb-2 font-semibold">TextLabel</h4>
            <CodeBlock code={`local label = Instance.new("TextLabel", frame)
label.Text = "Hello Nebrix!"
label.Size = Vector2.new(200, 50)
label.Position = Vector2.new(0, 0)`} />

            <h4 className="mt-6 mb-2 font-semibold">TextButton</h4>
            <Sig>button.<span className="text-primary">Clicked</span> = function()</Sig>
            <p className="text-sm text-muted-foreground">Set a function to handle button click events.</p>
            <CodeBlock code={`local button = Instance.new("TextButton", frame)
button.Text = "Click Me"
button.Size = Vector2.new(150, 40)

button.Clicked = function()
    print("Button was clicked!")
end`} />

            <h4 className="mt-6 mb-2 font-semibold">GUI Properties</h4>
            <PropTable rows={[
              { name: "Size", type: "Vector2", desc: "Width and height in pixels" },
              { name: "Position", type: "Vector2", desc: "X and Y position in pixels" },
              { name: "BackgroundColor3", type: "Color3", desc: "Background color" },
              { name: "Text", type: "string", desc: "Text content (Label/Button only)" },
              { name: "Visible", type: "boolean", desc: "Whether the element is visible" },
            ]} />
          </>
        ),
      },
    ],
  },
  {
    title: "Services",
    icon: Cpu,
    sections: [
      {
        id: "game",
        title: "game",
        text: "game GetService Workspace Lighting ScriptService PlayerGui",
        body: (
          <>
            <p>The root of the game hierarchy. Use it to access services and global containers.</p>
            <Sig>game:<span className="text-primary">GetService</span>(serviceName) → Service</Sig>
            <CodeBlock code={`local workspace = game:GetService("Workspace")
local lighting = game:GetService("Lighting")
local gui = game:GetService("PlayerGui")`} />
            <h4 className="mt-6 mb-2 font-semibold">Direct Properties</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><code>game.Workspace</code> — The 3D world container</li>
              <li><code>game.Lighting</code> — Lighting and atmosphere settings</li>
              <li><code>game.ScriptService</code> — Container for scripts</li>
              <li><code>game.PlayerGui</code> — Container for GUI elements</li>
            </ul>
          </>
        ),
      },
      {
        id: "workspace",
        title: "Workspace",
        text: "workspace game.Workspace 3D world parts",
        body: (
          <>
            <p>The 3D world where all parts and models exist. Accessible via <code>workspace</code> or <code>game.Workspace</code>.</p>
            <CodeBlock code={`-- Both of these work:
local part = Instance.new("Part", workspace)
local part2 = Instance.new("Part", game.Workspace)`} />
          </>
        ),
      },
      {
        id: "lighting",
        title: "Lighting",
        text: "Lighting TimeOfDay Brightness Ambient Fog SetTimeOfDay",
        body: (
          <>
            <p>Controls the lighting, atmosphere, and time of day in your game.</p>
            <h4 className="mt-6 mb-2 font-semibold">Properties</h4>
            <PropTable rows={[
              { name: "TimeOfDay", type: "number", desc: "Time in hours (0–24)" },
              { name: "Brightness", type: "number", desc: "Overall brightness multiplier" },
              { name: "Ambient", type: "Color3", desc: "Ambient light color" },
              { name: "OutdoorAmbient", type: "Color3", desc: "Outdoor ambient light color" },
              { name: "FogStart", type: "number", desc: "Distance where fog starts" },
              { name: "FogEnd", type: "number", desc: "Distance where fog is fully opaque" },
              { name: "FogColor", type: "Color3", desc: "Color of the fog" },
            ]} />
            <CodeBlock code={`local lighting = game.Lighting
lighting.TimeOfDay = 18.5
lighting.Brightness = 2
lighting.Ambient = Color3.fromRGB(150, 100, 100)
lighting.FogStart = 50
lighting.FogEnd = 500
lighting.FogColor = Color3.fromRGB(200, 200, 220)`} />
            <Sig>:<span className="text-primary">SetTimeOfDay</span>(time: number)</Sig>
            <CodeBlock code={`function onUpdate(dt)
    local lighting = game.Lighting
    lighting:SetTimeOfDay(lighting.TimeOfDay + dt * 0.1)
    if lighting.TimeOfDay > 24 then
        lighting.TimeOfDay = 0
    end
end`} />
          </>
        ),
      },
    ],
  },
  {
    title: "Utilities",
    icon: Wrench,
    sections: [
      {
        id: "math",
        title: "Math Extensions",
        text: "math.clamp lerp sign round randomFloat map distance",
        body: (
          <>
            <p>Extended math functions beyond the standard Lua math library.</p>
            <Sig><span className="text-primary">math.clamp</span>(value, min, max) → number</Sig>
            <CodeBlock code={`local speed = math.clamp(speed, 0, 100)`} />
            <Sig><span className="text-primary">math.lerp</span>(a, b, t) → number</Sig>
            <CodeBlock code={`local pos = math.lerp(0, 100, 0.5) -- Returns 50`} />
            <Sig><span className="text-primary">math.sign</span>(value) → number</Sig>
            <CodeBlock code={`local dir = math.sign(-5) -- Returns -1`} />
            <Sig><span className="text-primary">math.round</span>(value) → number</Sig>
            <CodeBlock code={`local rounded = math.round(4.7) -- Returns 5`} />
            <Sig><span className="text-primary">math.randomFloat</span>(min, max) → number</Sig>
            <CodeBlock code={`local speed = math.randomFloat(1.0, 5.0)`} />
            <Sig><span className="text-primary">math.map</span>(value, inMin, inMax, outMin, outMax) → number</Sig>
            <CodeBlock code={`local n = math.map(50, 0, 100, 0, 1) -- Returns 0.5`} />
            <Sig><span className="text-primary">math.distance</span>(vec1, vec2) → number</Sig>
            <CodeBlock code={`local dist = math.distance(
    Vector3.new(0, 0, 0),
    Vector3.new(10, 0, 0)
) -- Returns 10`} />
          </>
        ),
      },
      {
        id: "table",
        title: "Table Extensions",
        text: "table.find getn clear clone merge shuffle",
        body: (
          <>
            <p>Additional table manipulation functions.</p>
            <Sig><span className="text-primary">table.find</span>(tbl, value) → number?</Sig>
            <CodeBlock code={`local fruits = {"apple", "banana", "orange"}
local i = table.find(fruits, "banana") -- Returns 2`} />
            <Sig><span className="text-primary">table.getn</span>(tbl) → number</Sig>
            <CodeBlock code={`local count = table.getn({1, 2, 3, 4}) -- Returns 4`} />
            <Sig><span className="text-primary">table.clear</span>(tbl)</Sig>
            <CodeBlock code={`local list = {1, 2, 3}
table.clear(list) -- list is now {}`} />
            <Sig><span className="text-primary">table.clone</span>(tbl) → table</Sig>
            <CodeBlock code={`local copy = table.clone({a = 1, b = 2})`} />
            <Sig><span className="text-primary">table.merge</span>(tbl1, tbl2) → table</Sig>
            <CodeBlock code={`local merged = table.merge({a=1}, {b=2}) -- {a=1, b=2}`} />
            <Sig><span className="text-primary">table.shuffle</span>(tbl) → table</Sig>
            <CodeBlock code={`local deck = {1, 2, 3, 4, 5}
table.shuffle(deck)`} />
          </>
        ),
      },
      {
        id: "string",
        title: "String Extensions",
        text: "string.split trim startswith endswith replace",
        body: (
          <>
            <p>Additional string manipulation functions.</p>
            <Sig><span className="text-primary">string.split</span>(str, separator) → {`{string}`}</Sig>
            <CodeBlock code={`local parts = string.split("a,b,c", ",") -- {"a","b","c"}`} />
            <Sig><span className="text-primary">string.trim</span>(str) → string</Sig>
            <CodeBlock code={`string.trim("  hello  ") -- "hello"`} />
            <Sig><span className="text-primary">string.startswith</span>(str, prefix) → boolean</Sig>
            <CodeBlock code={`string.startswith("player_1", "player_") -- true`} />
            <Sig><span className="text-primary">string.endswith</span>(str, suffix) → boolean</Sig>
            <CodeBlock code={`string.endswith("game.lua", ".lua") -- true`} />
            <Sig><span className="text-primary">string.replace</span>(str, find, replace) → string</Sig>
            <CodeBlock code={`string.replace("Hello World", "World", "Nebrix")
-- "Hello Nebrix"`} />
          </>
        ),
      },
      {
        id: "task",
        title: "Task Library",
        text: "task.wait async timing",
        body: (
          <>
            <p>Functions for managing asynchronous tasks and timing.</p>
            <Sig><span className="text-primary">task.wait</span>()</Sig>
            <p className="text-sm text-muted-foreground">Yields execution. Also available as the global <code>wait()</code>.</p>
            <Note>The task library is minimal in the current version. More scheduling features are planned for future releases.</Note>
          </>
        ),
      },
      {
        id: "globals",
        title: "Global Functions",
        text: "print warn error onUpdate script workspace globals",
        body: (
          <>
            <Sig><span className="text-primary">print</span>(...)</Sig>
            <CodeBlock code={`print("Hello, Nebrix!")
print("Position:", part.Position)`} />
            <Sig><span className="text-primary">warn</span>(message)</Sig>
            <p className="text-sm text-muted-foreground">Outputs a warning message to the console.</p>
            <Sig><span className="text-primary">error</span>(message)</Sig>
            <p className="text-sm text-muted-foreground">Throws an error and stops execution.</p>
            <Sig><span className="text-primary">onUpdate</span>(dt: number)</Sig>
            <p className="text-sm text-muted-foreground">Called every frame if defined in your script. <code>dt</code> is delta time in seconds.</p>
            <CodeBlock code={`function onUpdate(dt)
    part.Rotation = part.Rotation + Vector3.new(0, 90 * dt, 0)
end`} />
            <h4 className="mt-6 mb-2 font-semibold">Global Variables</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><code>script</code> — Reference to the current script object</li>
              <li><code>workspace</code> — Shorthand for <code>game.Workspace</code></li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    title: "Examples",
    icon: Code2,
    sections: [
      {
        id: "examples",
        title: "Complete Examples",
        text: "spinning part bouncing ball button counter day night cycle",
        body: (
          <>
            <h4 className="mt-2 mb-2 font-semibold">Spinning Part</h4>
            <CodeBlock code={`local part = Instance.new("Part", workspace)
part.Position = Vector3.new(0, 10, 0)
part.Color = Color3.fromRGB(255, 100, 100)
part.Anchored = true

function onUpdate(dt)
    part.Rotation = part.Rotation + Vector3.new(0, 45 * dt, 0)
end`} />

            <h4 className="mt-8 mb-2 font-semibold">Bouncing Ball</h4>
            <CodeBlock code={`local ball = Instance.new("Sphere", workspace)
ball.Position = Vector3.new(0, 50, 0)
ball.Size = Vector3.new(2, 2, 2)
ball.Color = Color3.fromRGB(100, 150, 255)
ball.Anchored = false
ball.CanCollide = true

function onUpdate(dt)
    if ball:IsGrounded() then
        local vel = ball:GetVelocity()
        if vel.Y < 0 then
            ball:ApplyImpulse(Vector3.new(0, 80, 0))
        end
    end
end`} />

            <h4 className="mt-8 mb-2 font-semibold">Simple Button Counter</h4>
            <CodeBlock code={`local count = 0

local frame = Instance.new("Frame", game.PlayerGui)
frame.Size = Vector2.new(200, 100)
frame.Position = Vector2.new(10, 10)
frame.BackgroundColor3 = Color3.fromRGB(40, 40, 40)

local label = Instance.new("TextLabel", frame)
label.Size = Vector2.new(200, 50)
label.Text = "Count: 0"

local button = Instance.new("TextButton", frame)
button.Size = Vector2.new(200, 40)
button.Position = Vector2.new(0, 55)
button.Text = "Click Me!"
button.BackgroundColor3 = Color3.fromRGB(225, 29, 72)

button.Clicked = function()
    count = count + 1
    label.Text = "Count: " .. count
end`} />

            <h4 className="mt-8 mb-2 font-semibold">Day/Night Cycle</h4>
            <CodeBlock code={`local lighting = game.Lighting
lighting.TimeOfDay = 12

function onUpdate(dt)
    lighting.TimeOfDay = lighting.TimeOfDay + dt * 0.1
    if lighting.TimeOfDay >= 24 then
        lighting.TimeOfDay = 0
    end

    local time = lighting.TimeOfDay
    if time > 6 and time < 18 then
        lighting.Brightness = 2
    else
        lighting.Brightness = 0.3
    end
end`} />
          </>
        ),
      },
    ],
  },
];

/* ---------------------------------- Page ---------------------------------- */

const Docs = () => {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string>("introduction");

  const filtered = useMemo(() => {
    if (!query.trim()) return groups;
    const q = query.toLowerCase();
    return groups
      .map((g) => ({
        ...g,
        sections: g.sections.filter(
          (s) => s.title.toLowerCase().includes(q) || s.text.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.sections.length > 0);
  }, [query]);

  // Scroll spy
  useEffect(() => {
    const ids = groups.flatMap((g) => g.sections.map((s) => s.id));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Layout>
      {/* Header */}
      <section className="border-b border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-glow opacity-30 blur-3xl pointer-events-none" />
        <div className="container relative py-16 md:py-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium mb-4">
            <BookOpen className="w-3.5 h-3.5 text-primary" />
            <span className="text-muted-foreground">Lua API Documentation</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gradient glow-text">
            Nebrix Lua API
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Complete reference for scripting games in Nebrix using Lua. Build 3D worlds, apply physics, create GUIs, and more.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Tag>Lua 5.4</Tag>
            <Tag>API v1.0</Tag>
            <Tag>Case-insensitive properties</Tag>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="container py-10">
        <div className="grid lg:grid-cols-[260px_1fr] gap-10">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto pb-6">
            <div className="relative mb-5">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search docs..."
                className="pl-9 bg-surface-elevated border-border/50"
              />
            </div>

            <nav className="space-y-5">
              {filtered.map((g) => (
                <div key={g.title}>
                  <div className="flex items-center gap-2 px-2 mb-2 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                    <g.icon className="w-3.5 h-3.5 text-primary" />
                    {g.title}
                  </div>
                  <ul className="space-y-0.5">
                    {g.sections.map((s) => {
                      const active = activeId === s.id;
                      return (
                        <li key={s.id}>
                          <button
                            onClick={() => scrollTo(s.id)}
                            className={`w-full text-left px-3 py-1.5 rounded-md text-sm flex items-center gap-1.5 transition-colors ${
                              active
                                ? "bg-primary/10 text-primary border-l-2 border-primary font-medium"
                                : "text-muted-foreground hover:text-foreground hover:bg-surface-elevated border-l-2 border-transparent"
                            }`}
                          >
                            <ChevronRight className={`w-3 h-3 transition-transform ${active ? "translate-x-0.5" : ""}`} />
                            {s.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-sm text-muted-foreground px-2">No matches for "{query}"</p>
              )}
            </nav>
          </aside>

          {/* Content */}
          <article className="min-w-0 prose-invert max-w-none">
            {groups.map((g) => (
              <div key={g.title} className="mb-16">
                <div className="flex items-center gap-2 mb-1">
                  <g.icon className="w-4 h-4 text-primary" />
                  <p className="text-primary font-mono text-xs uppercase tracking-widest">{g.title}</p>
                </div>
                {g.sections.map((s) => (
                  <section
                    key={s.id}
                    id={s.id}
                    className="scroll-mt-24 py-8 border-b border-border/40 last:border-b-0"
                  >
                    <h2 className="text-3xl font-bold tracking-tight mb-4">{s.title}</h2>
                    <div className="text-muted-foreground space-y-3 leading-relaxed [&_code]:font-mono [&_code]:text-primary [&_code]:bg-primary/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[0.9em] [&_strong]:text-foreground [&_p]:text-muted-foreground [&_h3]:text-foreground [&_h3]:font-semibold [&_h3]:text-xl [&_h3]:mt-6 [&_h3]:mb-2 [&_h4]:text-foreground">
                      {s.body}
                    </div>
                  </section>
                ))}
              </div>
            ))}

            <footer className="text-center text-sm text-muted-foreground py-8 border-t border-border/40">
              © 2026 Nebrix Corporation. Documentation for Lua API v1.0
            </footer>
          </article>
        </div>
      </section>
    </Layout>
  );
};

export default Docs;
