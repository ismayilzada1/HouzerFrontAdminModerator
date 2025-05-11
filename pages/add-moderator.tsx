import { useState } from "react";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    VStack,
    Image,
    useToast,
} from "@chakra-ui/react";
import { NextSeo } from "next-seo";
import PageHeader from "../components/page-header";
import { createModerator } from "../services/adminService";
import {withAuth} from "../lib/withAuth";

function AddModerator() {
    const [formData, setFormData] = useState({
        email: "",
        phoneNumber: "",
        name: "",
        profileImage: "",
    });

    const [preview, setPreview] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const toast = useToast();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            const base64WithoutPrefix = result.replace(/^data:image\/\w+;base64,/, "");
            setFormData((prev) => ({ ...prev, profileImage: base64WithoutPrefix }));
            setPreview(result); // For preview only
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            console.log("Creating moderator with data:", formData);
            await createModerator(formData); // Using your service
            toast({
                title: "Moderator created.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            setFormData({
                email: "",
                phoneNumber: "",
                name: "",
                profileImage: "",
            });
            setPreview("");
        } catch (error) {
            console.error("Error creating moderator:", error);
            toast({
                title: "Error creating moderator.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <NextSeo title="Add Moderator" description="Add Moderator" />
            <PageHeader mb={6}>
                <PageHeader.Title>Add Moderator</PageHeader.Title>
            </PageHeader>
            <Box maxW="600px" mx="auto">
                <VStack spacing={5} align="stretch">
                    <FormControl>
                        <FormLabel>Email</FormLabel>
                        <Input name="email" value={formData.email} onChange={handleChange} />
                    </FormControl>

                    <FormControl>
                        <FormLabel>Phone Number</FormLabel>
                        <Input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
                    </FormControl>

                    <FormControl>
                        <FormLabel>Name</FormLabel>
                        <Input name="name" value={formData.name} onChange={handleChange} />
                    </FormControl>

                    <FormControl>
                        <FormLabel>Profile Image</FormLabel>
                        <Input type="file" accept="image/*" onChange={handleImageUpload} />
                        {preview && (
                            <Image
                                mt={3}
                                src={preview}
                                alt="Preview"
                                boxSize="150px"
                                objectFit="cover"
                                borderRadius="md"
                            />
                        )}
                    </FormControl>

                    <Button colorScheme="blue" onClick={handleSubmit} isLoading={isSubmitting}>
                        Submit
                    </Button>
                </VStack>
            </Box>
        </>
    );
}

export default withAuth(AddModerator, ['admin']);
