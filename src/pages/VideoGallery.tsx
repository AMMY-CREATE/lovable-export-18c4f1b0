import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

// Curated list of high-quality videos about North East India
const curatedVideos = [
    {
        id: "1",
        title: "The Pristine Beauty of Meghalaya",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with real NE video
        thumbnail: "https://images.unsplash.com/photo-1542640244-7e672d6cb466?auto=format&fit=crop&q=80",
        duration: "4:32",
        category: "Nature",
        state: "Meghalaya"
    },
    {
        id: "2",
        title: "Vibrant Hornbill Festival",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with real NE video
        thumbnail: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&q=80",
        duration: "12:15",
        category: "Culture",
        state: "Nagaland"
    },
    {
        id: "3",
        title: "A Journey Through Tawang",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with real NE video
        thumbnail: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80",
        duration: "8:45",
        category: "Travel",
        state: "Arunachal Pradesh"
    },
    {
        id: "4",
        title: "Tea Gardens of Assam",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with real NE video
        thumbnail: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80",
        duration: "5:20",
        category: "Lifestyle",
        state: "Assam"
    },
    {
        id: "5",
        title: "Majuli: The River Island",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with real NE video
        thumbnail: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80",
        duration: "10:05",
        category: "Documentary",
        state: "Assam"
    },
    {
        id: "6",
        title: "Trekking in Dzükou Valley",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with real NE video
        thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80",
        duration: "6:50",
        category: "Adventure",
        state: "Nagaland/Manipur"
    }
];

const VideoGallery = () => {
    const { toast } = useToast();
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    const handleUpload = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate upload process
        setTimeout(() => {
            setIsUploadOpen(false);
            toast({
                title: "Video Uploaded Successfully!",
                description: "Your video has been submitted for review and will appear in the gallery soon.",
            });
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-royal-ivory pt-24 pb-16">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-royal-maroon font-bold mb-4">
                                Cultural Video Gallery
                            </h1>
                            <p className="text-royal-charcoal text-lg md:text-xl font-body">
                                Immerse yourself in the vibrant traditions, breathtaking landscapes, and untold stories of North East India through the lens of our community.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                            <DialogTrigger asChild>
                                <Button className="bg-royal-gold hover:bg-gold-dark text-white px-6 py-6 rounded-full shadow-royal-cta flex items-center gap-2 text-lg">
                                    <Upload size={20} />
                                    Upload Video
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[500px] bg-white text-royal-black border-royal-champagne">
                                <DialogHeader>
                                    <DialogTitle className="font-heading text-2xl text-royal-maroon">Share Your Experience</DialogTitle>
                                    <DialogDescription className="text-royal-charcoal">
                                        Upload a video to showcase the beauty and culture of North East India to the world.
                                    </DialogDescription>
                                </DialogHeader>
                                <form onSubmit={handleUpload} className="space-y-4 mt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="title" className="text-royal-maroon font-semibold">Video Title</Label>
                                        <Input id="title" placeholder="E.g., Sunrise at Tiger Hill" required className="border-gray-200 focus-visible:ring-royal-gold" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="location" className="text-royal-maroon font-semibold">Location/State</Label>
                                        <Input id="location" placeholder="E.g., Sikkim" required className="border-gray-200 focus-visible:ring-royal-gold" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="url" className="text-royal-maroon font-semibold">YouTube URL (Optional)</Label>
                                        <Input id="url" type="url" placeholder="https://youtube.com/watch?v=..." className="border-gray-200 focus-visible:ring-royal-gold" />
                                    </div>
                                    <div className="space-y-2 pt-2">
                                        <Label className="text-royal-maroon font-semibold">Or Upload File</Label>
                                        <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:bg-royal-champagne/30 transition-colors cursor-pointer">
                                            <Upload className="mx-auto h-8 w-8 text-royal-gold mb-2" />
                                            <p className="text-sm text-royal-charcoal">Drag and drop your video file here, or click to browse</p>
                                            <p className="text-xs text-gray-500 mt-1">MP4, WebM up to 500MB</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="description" className="text-royal-maroon font-semibold">Description</Label>
                                        <Textarea id="description" placeholder="Tell us about this video..." className="border-gray-200 focus-visible:ring-royal-gold resize-none" rows={3} />
                                    </div>
                                    <Button type="submit" className="w-full bg-royal-maroon hover:bg-red-900 text-white py-6 text-lg mt-6">
                                        Submit Video
                                    </Button>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </motion.div>
                </div>

                {/* Video Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    {curatedVideos.map((video, index) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group bg-white rounded-2xl overflow-hidden shadow-royal-card hover:shadow-royal transition-all duration-300"
                        >
                            {activeVideo === video.id ? (
                                <div className="relative aspect-video w-full bg-black">
                                    <iframe
                                        src={`${video.embedUrl}?autoplay=1`}
                                        title={video.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="w-full h-full border-0"
                                    ></iframe>
                                    <button
                                        onClick={() => setActiveVideo(null)}
                                        className="absolute top-2 right-2 bg-black/50 hover:bg-black text-white p-1 rounded-full backdrop-blur-sm transition-colors z-10"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            ) : (
                                <div
                                    className="relative aspect-video w-full cursor-pointer overflow-hidden"
                                    onClick={() => setActiveVideo(video.id)}
                                >
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                        <div className="bg-royal-gold/90 text-white w-14 h-14 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg backdrop-blur-sm relative">
                                            <Play className="h-6 w-6 ml-1" fill="currentColor" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded backdrop-blur-md">
                                        {video.duration}
                                    </div>
                                </div>
                            )}

                            <div className="p-5">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-royal-gold">
                                        {video.category}
                                    </span>
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                        {video.state}
                                    </span>
                                </div>
                                <h3 className="font-heading text-xl text-royal-black font-bold mb-2 line-clamp-2">
                                    {video.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoGallery;
