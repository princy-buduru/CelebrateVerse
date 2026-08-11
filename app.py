from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from dotenv import load_dotenv
import os
from flask import send_from_directory
from werkzeug.utils import secure_filename
import traceback

# Load .env file
load_dotenv()

# Create Flask App
app = Flask(__name__)
CORS(app)

# Read MongoDB URI
mongo_uri = os.getenv("MONGO_URI")
print("✅MongoDB URI Loaded Successfully!")
# Connect to MongoDB
client = MongoClient(mongo_uri)

print("✅Connected to MongoDB Atlas!")
# Create CelebrateVerse Database
db = client["celebrateverse"]
UPLOAD_FOLDER = "uploads"

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

print("🎉 CelebrateVerse Database Ready!")

@app.route("/")


def home():

    return "CelebrateVerse Backend Running Successfully!"
@app.route("/save-celebration", methods=["POST"])
def save_celebration():

    print("Save Celebration API Called!")

    # ----------------------------
    # Receive Sender Data
    # ----------------------------

    celebration = request.form.get("celebration")
    theme = request.form.get("theme")
    letter = request.form.get("letter")

    photos = request.files.getlist("photos")
    song = request.files.get("song")
    song_title = request.form.get("songTitle")
    background_music = request.files.get("backgroundMusic")

    background_music_title = request.form.get(
        "backgroundMusicTitle"
    )
    voice_message = request.files.get("voiceMessage")
    if voice_message:

        print(
            "Voice Message Received:",
            voice_message.filename
        )

    else:

        print("No Voice Message Received")

    if background_music:

        print(
            "Background Music Received:",
            background_music.filename
        )

        print(
            "Background Music Title:",
            background_music_title
        )

    else:

        print("No Background Music Received")
    if song:

        print("Song Received:", song.filename)

        print("Song Title:", song_title)

    else:

        print("No Song Received")

    # ----------------------------
    # MongoDB Collection
    # ----------------------------

    celebrations = db["celebrations"]

    # ----------------------------
    # Create Celebration First
    # ----------------------------

    document = {

        "celebration": celebration,

        "theme": theme,

        "letter": letter,

        "photos": []

    }

    result = celebrations.insert_one(document)

    celebration_id = str(result.inserted_id)

    print("Celebration ID:", celebration_id)

    # ----------------------------
    # Create Celebration Folder
    # ----------------------------

    celebration_folder = os.path.join(

        app.config["UPLOAD_FOLDER"],

        celebration_id

    )

    os.makedirs(

        celebration_folder,

        exist_ok=True

    )

    print("Folder Created:", celebration_folder)
    voice_message_path = ""

    if voice_message and voice_message.filename != "":

        voice_filename = secure_filename(
            voice_message.filename
        )

        voice_message.save(
            os.path.join(
                celebration_folder,
                voice_filename
            )
        )

        voice_message_path = (
            f"{celebration_id}/{voice_filename}"
        )

        print(
            "Voice Message Saved:",
            voice_filename
        )

    background_music_path = ""

    if background_music and background_music.filename != "":

        background_music_filename = secure_filename(
            background_music.filename
        )

        background_music.save(
            os.path.join(
                celebration_folder,
                background_music_filename
            )
        )

        background_music_path = (
            f"{celebration_id}/{background_music_filename}"
        )

        print(
            "Background Music Saved:",
            background_music_filename
        )
    song_path = ""

    if song and song.filename != "":
        try:
            song_filename = secure_filename(song.filename)

            print("🎵 Song filename:", song_filename)
            print("🎵 Song content type:", song.content_type)

            song.save(
                os.path.join(
                    celebration_folder,
                    song_filename
                )
            )

            song_path = f"{celebration_id}/{song_filename}"

            print("✅ Song Saved:", song_filename)

        except Exception as e:
            print("❌ SONG ERROR:", str(e))
            traceback.print_exc()
            return jsonify({
                "success": False,
                "message": str(e)
            }), 500
    # ----------------------------
    # Save Photos
    # ----------------------------

    photo_paths = []

    for photo in photos:

        if photo.filename != "":

            filename = secure_filename(photo.filename)

            photo.save(

                os.path.join(

                    celebration_folder,

                    filename

                )

            )

            photo_paths.append(

                f"{celebration_id}/{filename}"

            )

            print("Photo Saved:", filename)

    # ----------------------------
    # Update MongoDB
    # ----------------------------

    celebrations.update_one(

        {

            "_id": result.inserted_id

        },

        {

            "$set": {

                "photos": photo_paths,
                 "song": song_path,

                "songTitle": song_title,
                "backgroundMusic": background_music_path,

                "backgroundMusicTitle": background_music_title,
                "voiceMessage": voice_message_path

            }

        }

    )

    print("🎉 Celebration Saved Successfully!")

    return jsonify({

        "success": True,

        "celebrationId": celebration_id

    })
@app.route("/get-celebration/<celebration_id>", methods=["GET"])
def get_celebration(celebration_id):

    celebration = db["celebrations"].find_one({
        "_id": ObjectId(celebration_id)
    })

    if not celebration:

        return jsonify({
            "success": False,
            "message": "Celebration not found"
        }), 404

    celebration["_id"] = str(celebration["_id"])

    return jsonify({
        "success": True,
        "celebration": celebration
    })
@app.route("/uploads/<path:filename>")
def uploaded_file(filename):

    return send_from_directory(
        app.config["UPLOAD_FOLDER"],
        filename
    )
if __name__ == "__main__":

    app.run(debug=True)