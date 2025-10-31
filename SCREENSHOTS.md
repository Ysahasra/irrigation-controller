# 📸 Screenshots & Demo

## Main Dashboard
![Dashboard Overview](https://via.placeholder.com/800x500/2c3e50/ffffff?text=Dashboard+Overview)

*Main dashboard showing real-time sensor data, weather conditions, and irrigation controls*

---

## Soil Monitoring Section
![Soil Monitoring](https://via.placeholder.com/800x400/27ae60/ffffff?text=Soil+Humidity+%26+Temperature)

**Features:**
- Live soil humidity percentage with visual progress bar
- Current temperature reading
- Color-coded indicators (Red: Dry, Green: Good)
- Last updated timestamp
- "Simulate New Reading" button for testing

---

## Weather Integration
![Weather Section](https://via.placeholder.com/800x400/3498db/ffffff?text=Current+Weather+Data)

**Displays:**
- Current temperature and conditions
- Weather description (Sunny, Cloudy, Rainy, etc.)
- Humidity levels
- Wind speed
- 24-hour rain forecast
- Location (Hyderabad, IN)

---

## Smart Recommendation
![Smart Decision](https://via.placeholder.com/800x400/e74c3c/ffffff?text=Smart+Irrigation+Recommendation)

**Algorithm Output:**
- Clear YES/NO irrigation recommendation
- Detailed reasoning (e.g., "Soil humidity below threshold")
- Weather-aware decisions
- Visual alert styling (Green: No action, Red: Irrigate needed)

---

## Manual Control Panel
![Manual Control](https://via.placeholder.com/800x400/f39c12/ffffff?text=Manual+Irrigation+Control)

**Controls:**
- Manual ON button (green)
- Manual OFF button (red)
- Current irrigation status display
- Override smart recommendations when needed
- Instant status updates

---

## CRUD Operations - Settings Management
![CRUD Interface](https://via.placeholder.com/800x500/9b59b6/ffffff?text=Settings+CRUD+Management)

**CRUD Features:**

### CREATE
- "Add New Setting" button
- Form modal with fields:
  - Setting Name
  - Description
  - Value
- Real-time validation

### READ
- Table displaying all settings
- Columns: Name, Description, Value, Last Updated
- Clean, organized layout

### UPDATE
- "Edit" button for each setting
- Pre-filled form with existing data
- Save changes to MongoDB

### DELETE
- "Delete" button with confirmation dialog
- Safety check before removal
- Instant table refresh

---

## Irrigation Logs
![Activity Logs](https://via.placeholder.com/800x400/1abc9c/ffffff?text=Irrigation+Activity+Logs)

**Log Details:**
- Complete irrigation history
- Timestamp for each action
- Status (ON/OFF)
- Mode (Automatic/Manual)
- Reason for irrigation decision
- Scrollable list

---

## Responsive Mobile View
![Mobile View](https://via.placeholder.com/400x800/34495e/ffffff?text=Mobile+Responsive+Design)

**Mobile Features:**
- Fully responsive layout
- Touch-friendly buttons
- Optimized for small screens
- Same functionality as desktop
- Clean, modern UI

---

## Form Modal (CRUD)
![Form Modal](https://via.placeholder.com/600x400/16a085/ffffff?text=Add%2FEdit+Setting+Modal)

**Modal Features:**
- Overlay design
- Input fields with labels
- Save and Cancel buttons
- Client-side validation
- Smooth animations

---

## How to Take Your Own Screenshots

1. **Start both servers:**
   ```bash
   cd backend && npm start
   cd frontend && npm start
   ```

2. **Open http://localhost:4200**

3. **Generate some data:**
   - Click "Simulate New Reading" 2-3 times
   - View the dashboard populate with data

4. **Test CRUD operations:**
   - Add a new setting (e.g., "Water Duration: 15 minutes")
   - Edit an existing setting
   - View the settings table

5. **Take screenshots:**
   - Use Windows Snipping Tool (Win + Shift + S)
   - Or browser developer tools
   - Save as PNG files

6. **Update this file:**
   - Replace placeholder URLs with actual image paths
   - Upload images to `screenshots/` folder
   - Update README.md to reference these images

---

## Video Demo

**Record a 2-minute demo video showing:**
1. Dashboard overview (10 seconds)
2. Simulate sensor data (10 seconds)
3. Check weather integration (10 seconds)
4. View smart recommendation (10 seconds)
5. Manual control ON/OFF (15 seconds)
6. CRUD operations:
   - Create new setting (20 seconds)
   - Edit setting (15 seconds)
   - Delete setting (15 seconds)
7. View irrigation logs (10 seconds)
8. Refresh and verify (15 seconds)

**Tools for recording:**
- **Windows**: Xbox Game Bar (Win + G)
- **OBS Studio** (free, professional)
- **ShareX** (free, easy)

Upload to:
- YouTube (unlisted)
- Google Drive
- Add link to README.md

---

## Adding Screenshots to README

Replace placeholder images in README.md:

```markdown
## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### CRUD Operations
![CRUD](screenshots/crud-interface.png)

### Mobile View
![Mobile](screenshots/mobile-view.png)
```

Create a `screenshots/` folder and add your images there!
