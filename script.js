<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Advanced EmotiTune Generator</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap">
    <link rel="stylesheet" href="style.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js"></script>
    <script defer src="script.js"></script>
</head>
<body>
    <div class="container">
        <h1>Welcome to EmotiTune!</h1>
        <p>Adjust the sliders to express your feelings, and I'll create a unique soundscape for you.</p>

        <div class="mood-selector">
            <div class="slider-group">
                <label for="valence-slider" class="block text-lg font-semibold mb-2">Valence (Positive/Negative)</label>
                <input type="range" id="valence-slider" min="0" max="100" value="50" class="w-full h-2 bg-green-100 rounded-lg appearance-none cursor-pointer">
                <span id="valence-value" class="text-gray-600 text-sm mt-1 block">Neutral (50%)</span>
                <p class="text-xs text-gray-500 mt-1">0% = Very Negative, 100% = Very Positive</p>
            </div>

            <div class="slider-group mt-6">
                <label for="arousal-slider" class="block text-lg font-semibold mb-2">Arousal (Energetic/Calm)</label>
                <input type="range" id="arousal-slider" min="0" max="100" value="50" class="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer">
                <span id="arousal-value" class="text-gray-600 text-sm mt-1 block">Moderate (50%)</span>
                <p class="text-xs text-gray-500 mt-1">0% = Very Calm, 100% = Very Energetic</p>
            </div>
        </div>

        <button id="play-button" class="play-button">Play Music</button>
        <button id="stop-button" class="stop-button">Stop Music</button>

        <p id="message" class="message"></p>
    </div>
</body>
</html>

<style>
    /* We're importing the Inter font for a nice look */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

    /* Basic styling for the whole page */
    body {
        font-family: 'Inter', sans-serif; /* Using our special font */
        background-color: #f0f4f8; /* A very light blue background */
        display: flex; /* Helps us center things */
        justify-content: center; /* Centers horizontally */
        align-items: center; /* Centers vertically */
        min-height: 100vh; /* Makes sure the page takes up the whole screen height */
        margin: 0; /* Removes extra space around the edges */
        color: #333; /* Dark gray text color */
    }

    /* Styling for the main container box */
    .container {
        background-color: #ffffff; /* White background for the box */
        padding: 2.5rem; /* Space inside the box */
        border-radius: 1.5rem; /* Rounded corners for the box */
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); /* A soft shadow */
        text-align: center; /* Centers text inside the box */
        max-width: 90%; /* Makes sure it fits on smaller screens */
        width: 500px; /* Max width for the box */
        box-sizing: border-box; /* Includes padding in the width calculation */
    }

    h1 {
        color: #4a5568; /* Darker blue-gray for the heading */
        margin-bottom: 1rem; /* Space below the heading */
        font-size: 2.25rem; /* Larger font size */
        font-weight: 700; /* Bold font */
    }

    p {
        color: #718096; /* Lighter blue-gray for paragraphs */
        margin-bottom: 1.5rem; /* Space below paragraphs */
        line-height: 1.6; /* Makes text easier to read */
    }

    .mood-selector {
        margin-bottom: 2rem; /* Space below the mood selector */
    }

    /* Styling for each group of slider and label */
    .slider-group {
        margin-bottom: 1.5rem; /* Space between slider groups */
    }

    /* Styling for the slider */
    input[type="range"] {
        -webkit-appearance: none; /* Removes default browser styling */
        appearance: none;
        background: #a7d9f7; /* Light blue track */
        outline: none;
        opacity: 0.7;
        transition: opacity .2s;
        border-radius: 0.5rem; /* Rounded track */
    }

    input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 24px; /* Size of the slider handle */
        height: 24px; /* Size of the slider handle */
        background: #4299e1; /* Blue color for the handle (default) */
        cursor: pointer;
        border-radius: 50%; /* Makes the handle round */
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2); /* Shadow for the handle */
    }

    input[type="range"]::-moz-range-thumb {
        width: 24px;
        height: 24px;
        background: #4299e1;
        cursor: pointer;
        border-radius: 50%;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    }

    /* Specific colors for valence and arousal sliders */
    #valence-slider::-webkit-slider-thumb {
        background: #48bb78; /* Green for Valence */
    }
    #valence-slider::-moz-range-thumb {
        background: #48bb78;
    }

    #arousal-slider::-webkit-slider-thumb {
        background: #9f7aea; /* Purple for Arousal */
    }
    #arousal-slider::-moz-range-thumb {
        background: #9f7aea;
    }

    /* Styling for the buttons */
    .play-button, .stop-button {
        background-color: #4299e1; /* Blue background */
        color: white; /* White text */
        padding: 0.75rem 1.5rem; /* Space inside the button */
        border: none; /* No border */
        border-radius: 0.75rem; /* Rounded corners */
        font-size: 1.125rem; /* Larger font size */
        cursor: pointer; /* Changes mouse to a hand when hovering */
        transition: background-color 0.3s ease, transform 0.1s ease; /* Smooth animation */
        margin: 0.5rem; /* Space around buttons */
        box-shadow: 0 4px 10px rgba(66, 153, 225, 0.3); /* Soft blue shadow */
    }

    .play-button:hover, .stop-button:hover {
        background-color: #3182ce; /* Darker blue on hover */
        transform: translateY(-2px); /* Slightly lift button on hover */
    }

    .play-button:active, .stop-button:active {
        transform: translateY(0); /* Push button down on click */
        box-shadow: 0 2px 5px rgba(66, 153, 225, 0.2);
    }

    /* Styling for the message area */
    .message {
        margin-top: 1.5rem; /* Space above the message */
        font-style: italic; /* Italic text */
        color: #5a677a; /* Grayish text */
        min-height: 1.5rem; /* Ensures space even when empty */
    }

    /* Responsive adjustments for smaller screens */
    @media (max-width: 600px) {
        .container {
            padding: 1.5rem; /* Less padding on small screens */
            margin: 1rem; /* Add some margin to the sides */
        }

        h1 {
            font-size: 1.75rem; /* Smaller heading on small screens */
        }

        .play-button, .stop-button {
            width: calc(50% - 1rem); /* Make buttons take half width */
            margin: 0.25rem; /* Less margin between buttons */
        }
    }
</style>

<script>
    // This script controls the emotionally intelligent music generator.
    // It uses Tone.js for audio synthesis and manipulation.

    // Wait until the entire HTML document is loaded before running our script.
    window.onload = function() {
        // --- 1. Get DOM Elements (Our UI components) ---
        const playButton = document.getElementById('play-button');
        const stopButton = document.getElementById('stop-button');
        const messageDisplay = document.getElementById('message');
        const valenceSlider = document.getElementById('valence-slider');
        const arousalSlider = document.getElementById('arousal-slider');
        const valenceValueDisplay = document.getElementById('valence-value');
        const arousalValueDisplay = document.getElementById('arousal-value');

        // --- 2. Tone.js Instrument Setup (Our Orchestra) ---
        // We'll use different synths for different musical roles.

        // Main Melody Synth: A warm, rich sound for the main tune.
        const melodySynth = new Tone.PolySynth(Tone.FMSynth, {
            volume: -10, // Increased default volume
            oscillator: {
                type: "sine" // Smooth sine wave
            },
            envelope: {
                attack: 0.05,
                decay: 0.3,
                sustain: 0.5,
                release: 1.2
            },
            modulation: {
                type: "square" // Adds a subtle vibrato/texture
            },
            modulationEnvelope: {
                attack: 0.1,
                decay: 0.2,
                sustain: 0.3,
                release: 0.01
            }
        }); // Removed .toDestination() here, will connect via filter

        // Melody Filter: To control the brightness/mellowess of the melody
        const melodyFilter = new Tone.Filter({
            type: "lowpass",
            frequency: 400, // Initial frequency
            Q: 1 // Initial Q
        }).toDestination();

        // Bass Synth: A deep, resonant sound for the low notes.
        const bassSynth = new Tone.MonoSynth({
            volume: -15, // Increased default volume
            oscillator: {
                type: "sawtooth" // Rich, buzzy sound
            },
            envelope: {
                attack: 0.01,
                decay: 0.4,
                sustain: 0.1,
                release: 0.8
            },
            filter: {
                Q: 2,
                type: "lowpass",
                rolloff: -24
            },
            filterEnvelope: {
                attack: 0.02,
                decay: 0.2,
                sustain: 0.5,
                release: 2,
                baseFrequency: 200,
                octaves: 3
            }
        }).toDestination();

        // Pad Synth: A soft, sustained sound for atmosphere and harmony.
        const padSynth = new Tone.PolySynth(Tone.AMSynth, {
            volume: -12, // Increased default volume
            oscillator: {
                type: "triangle" // Gentle, mellow sound
            },
            envelope: {
                attack: 1,
                decay: 0.5,
                sustain: 0.8,
                release: 3
            },
            harmonicity: 3.01 // Adds richness
        }).toDestination();

        // Drums (Kick and Snare): Using simple synths for percussion.
        const kick = new Tone.MembraneSynth().toDestination();
        const snare = new Tone.NoiseSynth({
            envelope: {
                attack: 0.005,
                decay: 0.1,
                sustain: 0
            }
        }).toDestination();

        // --- CONCEPTUAL: Tone.Sampler for custom audio (e.g., Bollywood samples) ---
        // To use this, you would need to host your audio files online and replace the
        // placeholder URLs with your actual audio file URLs.
        /*
        const bollywoodSampler = new Tone.Sampler({
            urls: {
                "C4": "path/to/your/bollywood_loop_c4.mp3",
                "D4": "path/to/your/bollywood_percussion_d4.wav",
                // Add more notes and corresponding sample URLs as needed
            },
            onload: () => {
                console.log("Bollywood samples loaded!");
            }
        }).toDestination();
        */

        // --- 3. Audio Effects (Our Sound Enhancers) ---
        // These effects will make our music more expressive.
        const reverb = new Tone.Reverb({
            decay: 4, // How long the reverb tail is
            preDelay: 0.01, // Short delay before reverb starts
            wet: 0.5 // How much of the effect is mixed in (0-1)
        }).toDestination();

        const delay = new Tone.FeedbackDelay({
            delayTime: "8n", // Delay time (e.g., an eighth note)
            feedback: 0.4, // How much of the delayed sound feeds back into itself
            wet: 0.2 // How much of the effect is mixed in
        }).toDestination();

        const chorus = new Tone.Chorus({
            frequency: 1.5, // Speed of the chorus effect
            delayTime: 3.5, // Delay time for the chorus voices
            depth: 0.7, // Depth of the chorus effect
            wet: 0.3 // Mix amount
        }).toDestination();

        // Connect synths to effects.
        // MelodySynth now connects to melodyFilter, then to reverb and chorus
        melodySynth.connect(melodyFilter);
        melodyFilter.connect(reverb);
        melodyFilter.connect(chorus); // Add chorus to melody for richness

        padSynth.connect(reverb); // Pad synth directly to reverb

        // Bass synth will be dry (no effects) for punchiness.
        // Kick and Snare will be dry.

        // --- 4. Global State Variables ---
        let isPlaying = false; // Tracks if music is currently playing
        let currentMelodyLoop = null; // Stores our melody loop
        let currentBassSequence = null;   // Stores our bass sequence (changed from loop)
        let currentPadSequence = null;    // Stores our pad (chord) sequence (changed from loop)
        let currentDrumSequence = null;   // Stores our drum sequence (changed from loop)

        // --- 5. Musical Parameters based on Emotion (The Core Logic) ---
        // These functions will translate our slider values into musical properties.

        // Choose a musical scale based on Valence (positive/negative)
        function getScale(valence) {
            // Higher valence = major (happy), lower valence = minor (sad/melancholic)
            if (valence >= 75) return ["C4", "D4", "E4", "F4", "G4", "A4", "B4"]; // C Major (very positive)
            if (valence >= 60) return ["G4", "A4", "B4", "C5", "D5", "E5", "F#5"]; // G Major (positive)
            if (valence >= 40) return ["C4", "D4", "Eb4", "F4", "G4", "Ab4", "Bb4"]; // C Minor (neutral/slightly melancholic)
            if (valence >= 25) return ["A3", "B3", "C4", "D4", "E4", "F4", "G4"]; // A Minor (melancholic)
            return ["D3", "E3", "F3", "G3", "A3", "Bb3", "C4"]; // D Minor (very negative/somber)
        }

        // Determine tempo (BPM) based on Arousal (energetic/calm)
        function getTempo(arousal) {
            // Maps 0-100 arousal to 60-180 BPM for a wider range
            return 60 + (arousal / 100) * 120;
        }

        // Generate a chord progression based on Valence
        // Each inner array now contains [root_note_for_bass, [full_chord_for_pad]]
        function getChordProgression(valence) {
            if (valence >= 75) return [
                ["C3", ["C4", "E4", "G4"]], // C Major
                ["F3", ["F4", "A4", "C5"]], // F Major
                ["G3", ["G4", "B4", "D5"]], // G Major
                ["C3", ["C4", "E4", "G4"]]  // C Major
            ];
            if (valence >= 60) return [
                ["G3", ["G4", "B4", "D5"]], // G Major
                ["C4", ["C5", "E5", "G5"]], // C Major
                ["D4", ["D5", "F#5", "A5"]], // D Major
                ["G3", ["G4", "B4", "D5"]]  // G Major
            ];
            if (valence >= 40) return [
                ["A3", ["A3", "C4", "E4"]], // A Minor
                ["D3", ["D3", "F4", "A4"]], // D Minor
                ["G3", ["G3", "B3", "D4"]], // G Major
                ["C4", ["C4", "E4", "G4"]]  // C Major
            ];
            if (valence >= 25) return [
                ["A3", ["A3", "C4", "E4"]], // A Minor
                ["E3", ["E3", "G#3", "B3"]], // E Major (harmonic minor dominant)
                ["A3", ["A3", "C4", "E4"]], // A Minor
                ["D3", ["D3", "F4", "A4"]]  // D Minor
            ];
            return [
                ["D3", ["D3", "F3", "A3"]], // D Minor
                ["G3", ["G3", "Bb3", "D4"]], // G Minor
                ["A3", ["A3", "C#4", "E4"]], // A Major (harmonic minor dominant)
                ["D3", ["D3", "F3", "A3"]]  // D Minor
            ];
        }

        // Adjust reverb wetness based on Arousal (more calm = more reverb)
        function getReverbWetness(arousal) {
            // Maps 0-100 arousal to 0.7 (less reverb) to 1.0 (more reverb)
            // Inverted for more reverb on calm (low arousal)
            return 0.3 + (1 - (arousal / 100)) * 0.7; // Range from 0.3 (energetic) to 1.0 (calm)
        }

        // Adjust melody complexity and character based on Arousal and Valence
        function getMelodyPattern(arousal, scale, valence) {
            const notes = scale.slice(0, 5); // Use first 5 notes of the scale for simplicity
            const octaveUpNotes = notes.map(n => Tone.Midi(n).transpose(12).toNote());

            if (arousal >= 70) {
                // Very Energetic: faster, more notes, wider leaps, arpeggiated, brighter sound
                melodyFilter.frequency.value = 1200; // Brighter filter cutoff
                melodyFilter.Q.value = 0.5; // Less resonant
                return new Tone.Pattern(function(time, note) {
                    melodySynth.triggerAttackRelease(note, "16n", time);
                }, notes.concat(octaveUpNotes, [notes[0], octaveUpNotes[2]]), "up"); // More notes, wider range
            } else if (arousal >= 40) {
                // Moderate: simple melodic phrases, balanced sound
                melodyFilter.frequency.value = 600; // Neutral filter cutoff
                melodyFilter.Q.value = 1; // Moderate resonance
                return new Tone.Pattern(function(time, note) {
                    melodySynth.triggerAttackRelease(note, "8n", time);
                }, [notes[0], notes[2], notes[1], notes[3], notes[0], notes[4], notes[2]], "random");
            } else {
                // Calm: long, sustained notes, fewer notes, mellow sound
                melodyFilter.frequency.value = 200; // Muted filter cutoff
                melodyFilter.Q.value = 3; // More resonant, darker
                return new Tone.Pattern(function(time, note) {
                    melodySynth.triggerAttackRelease(note, "2n", time);
                }, [notes[0], notes[1], notes[0], notes[2]], "down");
            }
        }

        // Adjust overall volume based on Arousal
        function getOverallVolume(arousal) {
            // Maps 0-100 arousal to -20dB (calm) to 0dB (energetic)
            return -20 + (arousal / 100) * 20;
        }

        // --- 6. Music Generation Functions ---

        // Function to start all musical components
        async function startMusic() {
            console.log("startMusic called. Audio context state:", Tone.context.state);
            // Ensure audio context is started (required by browsers)
            if (Tone.context.state !== 'running') {
                await Tone.start();
                console.log("Audio context resumed!");
            }
            console.log("Audio context started!");

            if (isPlaying) {
                console.log("Music is already playing. Skipping start.");
                return; // Don't start if already playing
            }
            isPlaying = true;

            messageDisplay.textContent = "Generating your unique soundscape...";

            // Reset master volume to audible level
            Tone.Destination.volume.value = 0;

            // Get current slider values
            const valence = parseInt(valenceSlider.value);
            const arousal = parseInt(arousalSlider.value);

            // Apply emotional mappings to musical parameters
            const currentScale = getScale(valence);
            const currentTempo = getTempo(arousal);
            const currentChordProgression = getChordProgression(valence);
            const currentReverbWetness = getReverbWetness(arousal);
            const currentOverallVolume = getOverallVolume(arousal);

            // Update Tone.js Transport and Effects
            Tone.Transport.bpm.value = currentTempo;
            reverb.wet.value = currentReverbWetness;
            Tone.Destination.volume.value = currentOverallVolume; // Apply overall volume

            // --- Melody Loop ---
            // Dispose of previous loop if it exists to prevent multiple loops running
            if (currentMelodyLoop) currentMelodyLoop.dispose();
            currentMelodyLoop = getMelodyPattern(arousal, currentScale, valence); // Pass valence too
            currentMelodyLoop.interval = "4n"; // Play a note every quarter note
            currentMelodyLoop.start(0); // Start immediately

            // --- Bass Sequence (fixed to use Tone.Sequence for reliable progression) ---
            if (currentBassSequence) currentBassSequence.dispose();
            // Get the root note for the bass line from the first element of each chord entry
            const bassNotes = currentChordProgression.map(chordEntry => chordEntry[0]);
            currentBassSequence = new Tone.Sequence((time, note) => {
                bassSynth.triggerAttackRelease(note, "1n", time);
            }, bassNotes, "1n").start(0); // Play each bass note for a whole note duration

            // --- Pad (Chord) Sequence (fixed to use Tone.Sequence for reliable progression) ---
            if (currentPadSequence) currentPadSequence.dispose();
            // Get the full chord array for the pad synth from the second element of each chord entry
            const padChords = currentChordProgression.map(chordEntry => chordEntry[1]);
            currentPadSequence = new Tone.Sequence((time, chord) => {
                padSynth.triggerAttackRelease(chord, "2n", time); // Play chord for 2 beats
            }, padChords, "2n").start(0); // Play every 2 beats

            // --- Drum Sequence (fixed to use Tone.Sequence for reliable progression) ---
            if (currentDrumSequence) currentDrumSequence.dispose();
            currentDrumSequence = new Tone.Sequence(function(time, note) {
                if (note === 'kick') {
                    kick.triggerAttackRelease("C2", "8n", time);
                } else if (note === 'snare') {
                    snare.triggerAttackRelease("8n", time);
                }
            }, [
                ['kick', null, null, null], // Beat 1: Kick
                [null, 'snare', null, null], // Beat 2: Snare
                ['kick', null, null, null], // Beat 3: Kick
                [null, 'snare', null, null]  // Beat 4: Snare
            ], "4n").start(0);


            // Start the main Tone.js transport (this is the master clock for all sequences/loops)
            Tone.Transport.start();

            messageDisplay.textContent = "Your emotional soundscape is playing!";

            // --- CONCEPTUAL: Python Backend Integration Example ---
            // If you had a Python backend (e.g., Flask/FastAPI) running at 'http://localhost:5000/generate-emotion-data',
            // you could send current emotional parameters and receive more complex musical data or AI-generated insights.
            /*
            fetch('http://localhost:5000/generate-emotion-data', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ valence: valence, arousal: arousal }),
            })
            .then(response => response.json())
            .then(data => {
                console.log('Received data from Python backend:', data);
                // You could then use this data to further refine musical parameters,
                // e.g., data.complex_rhythm_pattern, data.unique_melody_phrase, etc.
            })
            .catch((error) => {
                console.error('Error communicating with Python backend:', error);
            });
            */
        }

        // Function to stop all musical components
        function stopMusic() {
            console.log("Attempting to stop music...");
            if (!isPlaying) {
                console.log("Music is already stopped.");
                return; // Don't stop if not playing
            }
            isPlaying = false;

            messageDisplay.textContent = "Music stopped.";

            // --- IMPORTANT FIX: Stop individual sequences/patterns BEFORE stopping the Transport ---
            // This ensures all scheduled events are cancelled.
            if (currentMelodyLoop) {
                currentMelodyLoop.stop();
                currentMelodyLoop.dispose(); // Dispose after stopping
                currentMelodyLoop = null;
            }
            if (currentBassSequence) {
                currentBassSequence.stop();
                currentBassSequence.dispose();
                currentBassSequence = null;
            }
            if (currentPadSequence) {
                currentPadSequence.stop();
                currentPadSequence.dispose();
                currentPadSequence = null;
            }
            if (currentDrumSequence) {
                currentDrumSequence.stop();
                currentDrumSequence.dispose();
                currentDrumSequence = null;
            }

            // Now stop the main Tone.js transport
            Tone.Transport.stop();
            console.log("Tone.Transport stopped.");


            // Release any lingering notes from synths (good practice)
            melodySynth.releaseAll();
            padSynth.releaseAll();
            // Removed bassSynth.releaseAll(), kick.releaseAll(), snare.releaseAll() as they are not PolySynths
            console.log("Synths released.");

            // Reset Tone.Destination volume to default or a low value to ensure silence
            Tone.Destination.volume.value = -Infinity; // Mute completely
        }

        // --- 7. Event Listeners (Making our UI interactive) ---

        // Listen for clicks on the Play button
        playButton.addEventListener('click', startMusic);

        // Listen for clicks on the Stop button
        stopButton.addEventListener('click', stopMusic);

        // Update valence display when slider moves
        valenceSlider.addEventListener('input', () => {
            const val = parseInt(valenceSlider.value);
            let text = `${val}%`;
            if (val <= 25) text = `Very Negative (${val}%)`;
            else if (val <= 45) text = `Negative (${val}%)`;
            else if (val <= 55) text = `Neutral (${val}%)`;
            else if (val <= 75) text = `Positive (${val}%)`;
            else text = `Very Positive (${val}%)`;
            valenceValueDisplay.textContent = text;

            // If music is playing, update it dynamically
            if (isPlaying) {
                updateMusicParameters();
            }
        });

        // Update arousal display when slider moves
        arousalSlider.addEventListener('input', () => {
            const val = parseInt(arousalSlider.value);
            let text = `${val}%`;
            if (val <= 25) text = `Very Calm (${val}%)`;
            else if (val <= 45) text = `Calm (${val}%)`;
            else if (val <= 55) text = `Moderate (${val}%)`;
            else if (val <= 75) text = `Energetic (${val}%)`;
            else text = `Very Energetic (${val}%)`;
            arousalValueDisplay.textContent = text;

            // If music is playing, update it dynamically
            if (isPlaying) {
                updateMusicParameters();
            }
        });

        // Function to dynamically update music parameters without stopping and restarting
        function updateMusicParameters() {
            const valence = parseInt(valenceSlider.value);
            const arousal = parseInt(arousalSlider.value);

            // Update tempo
            Tone.Transport.bpm.value = getTempo(arousal);

            // Update reverb wetness
            reverb.wet.value = getReverbWetness(arousal);

            // Update overall volume
            Tone.Destination.volume.value = getOverallVolume(arousal);

            // Re-create melody loop if scale or pattern type changes
            const newScale = getScale(valence);
            const newMelodyPattern = getMelodyPattern(arousal, newScale, valence); // Pass valence

            // Check if the melody pattern's notes or type have changed.
            const melodyPatternChanged = (currentMelodyLoop && (currentMelodyLoop.values.toString() !== newMelodyPattern.values.toString() || currentMelodyLoop.pattern !== newMelodyPattern.pattern));

            if (melodyPatternChanged) {
                 if (currentMelodyLoop) {
                     currentMelodyLoop.stop();
                     currentMelodyLoop.dispose();
                 }
                 currentMelodyLoop = newMelodyPattern;
                 currentMelodyLoop.interval = "4n";
                 currentMelodyLoop.start(0);
            }

            // Re-create bass and pad sequences if chord progression changes.
            const newChordProgression = getChordProgression(valence);

            // Check if chord progression has changed (simple string comparison of JSON)
            // Compare only the chord arrays for the pad synth
            const oldPadChords = currentPadSequence ? currentPadSequence.values : [];
            const newPadChords = newChordProgression.map(c => c[1]);

            if (JSON.stringify(oldPadChords) !== JSON.stringify(newPadChords)) {
                // Stop and dispose old sequences
                if (currentBassSequence) {
                    currentBassSequence.stop();
                    currentBassSequence.dispose();
                }
                if (currentPadSequence) {
                    currentPadSequence.stop();
                    currentPadSequence.dispose();
                }

                // Re-create bass sequence
                const bassNotes = newChordProgression.map(chordEntry => chordEntry[0]);
                currentBassSequence = new Tone.Sequence((time, note) => {
                    bassSynth.triggerAttackRelease(note, "1n", time);
                }, bassNotes, "1n").start(0);

                // Re-create pad sequence
                currentPadSequence = new Tone.Sequence((time, chord) => {
                    padSynth.triggerAttackRelease(chord, "2n", time);
                }, newPadChords, "2n").start(0);
            }
            // Drum sequence doesn't change based on sliders, so no update needed here.
        }

        // Initial update of slider displays when the page loads
        valenceSlider.dispatchEvent(new Event('input'));
        arousalSlider.dispatchEvent(new Event('input'));
    };
</script>
