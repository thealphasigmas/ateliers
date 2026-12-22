<div align="center">

# Roomform

**A walkable 1BHK apartment and furniture planner by THE SIGMAS**

[Open the tour](https://thealphasigmas.github.io/ateliers/) · [Five designs](#five-designs) · [Controls](#controls) · [Run locally](#run-locally)

</div>

Step through the front door, compare furniture arrangements and test how the rooms feel from eye level. The apartment includes a living room, a parallel kitchen, two washrooms, a bedroom and a wall-mounted devghar. Look down from the window to see the shared garden, or visit it at ground level.

## Five designs

Choose **Looks** to switch designs. Use **Tools → Compare looks** to see two versions from the same camera angle.

| Design | Palette | Layout |
| --- | --- | --- |
| Walnut & Ink | Charcoal, walnut, cognac | Three-seat sofa facing the TV, a guest chair and paired bedside lamps |
| Forest Brass | Deep green, brass, dark wood | Reading chair by the window, loveseat and garden-facing bed |
| Midnight Oak | Navy, cool grey, oak | A window desk and extra storage in the bedroom |
| Plum & Smoke | Plum, blush, smoke | Dining space for two and a dressing corner |
| Ivory & Teak | Linen, teak, sage | Open centre aisle and reversed bedroom layout |

## Controls

| Goal | How |
| --- | --- |
| Walk and look | Use the on-screen joystick and swipe, or use WASD and drag |
| Adjust the camera | Pinch to zoom or open **View** for height, angle and zoom controls |
| Explore without the interface | Choose **View → Hide controls**, then **Show controls** to return |
| Edit a piece | Tap it for colour, finish, dimensions, rotation, swapping or removal |
| Move or add | Hold and drag, or tap **Add**. Green indicates an available placement. Red flags a possible overlap |
| Change the mood | Use **Lights** to dim the ceiling, choose colours and switch rooms. **Ambience** controls daylight, curtains, fans and doors |
| Try the appliances | Select the TV or washing machine and use its action button |
| Visit the garden | Open **Tools → Visit garden**. Use the same menu to return |
| Measure and capture | **Tools** includes a floor ruler, snapshots and video recording where supported |

The living-room clock follows the viewer’s local device time. The simulated daylight can be changed independently. The TV features an original illustrated scene.

![A fox pilot and its bird copilot above the mountains](cartoon.jpg)

## Mobile and storage

Phones start in Walk mode with Lite graphics. The first interaction requests fullscreen on supported devices. Use the fullscreen icon to retry or exit. Choose High or Ultra under **Tools** for reflections and shadows on more powerful devices.

Edits are stored separately for each design in browser local storage. They stay on that device and site address. Clearing site data removes them. Camera recordings and snapshots download locally.

The dimensions, exterior and furniture are visual estimates. Measure the room and furniture before ordering or fitting anything.

## Run locally

Use a WebGL 2 capable browser. The repository is a static website with no build step. Run the following command from its root.

```sh
python3 -m http.server 8080
```

Open [localhost:8080](http://localhost:8080/). Keep the JavaScript modules and cartoon image beside the HTML file when deploying.

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Responsive controls and interface |
| [app.js](app.js) | Geometry, lighting, furniture, animation, interaction and local saves |
| [cartoon.jpg](cartoon.jpg) | TV illustration |
| [THREE-LICENSE.txt](THREE-LICENSE.txt) | MIT license for the bundled Three.js r180 modules and add-ons |
