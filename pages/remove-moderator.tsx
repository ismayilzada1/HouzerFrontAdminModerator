import {
    Box,
    VStack,
    Avatar,
    Text,
    HStack,
    IconButton,
    useToast,
    Tooltip,
    Card,
    CardBody,
    Stack,
} from "@chakra-ui/react";
import { NextSeo } from "next-seo";
import PageHeader from "../components/page-header";
import React, { useEffect, useState } from "react";
import { getAllModerators, deleteModerator } from "../services/adminService";
import { FaTrashAlt } from "react-icons/fa";
import useSearchStore from "../lib/searchStore";
import {withAuth} from "../lib/withAuth";

interface Moderator {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    profileImage: string;
}

function RemoveModerator() {
    const [moderators, setModerators] = useState<Moderator[]>([]);
    const toast = useToast();
    const searchTerm = useSearchStore((state) => state.searchTerm);

    useEffect(() => {
        const fetchModerators = async () => {
            try {
                const result = await getAllModerators();
                if (result.success) {
                    setModerators(result.moderators); // Set the fetched moderators
                    console.log(result.moderators);
                } else {
                    toast({
                        title: result.message || "Error fetching moderators.",
                        status: "error",
                        duration: 3000,
                        isClosable: true,
                    });
                }
            } catch (error) {
                console.error("Error fetching moderators:", error);
                toast({
                    title: "Error fetching moderators.",
                    status: "error",
                    duration: 3000,
                    isClosable: true,
                });
            }
        };

        fetchModerators();
    }, [toast]);

    const handleRemove = async (moderatorId: string) => {
        try {
            const result = await deleteModerator(moderatorId);

            console.log(result);
            if (result.success) {
                toast({
                    title: "Moderator removed.",
                    status: "success",
                    duration: 3000,
                    isClosable: true,
                });

                setModerators((prev) => prev.filter((mod) => mod.moderatorId !== moderatorId));
            } else {
                toast({
                    title: "Error removing moderator.",
                    status: "error",
                    duration: 3000,
                    isClosable: true,
                });
            }
        } catch (error) {
            console.error("Error removing moderator:", error);
            toast({
                title: "Error removing moderator.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };

    const filteredModerators = searchTerm
        ? moderators.filter((mod) => {
            const term = searchTerm.toLowerCase();
            return (
                mod.name?.toLowerCase().includes(term) ||
                mod.email?.toLowerCase().includes(term) ||
                mod.phoneNumber?.toLowerCase().includes(term)
            );
        })
        : moderators;

    return (
        <>
            <NextSeo title="Remove Moderator" description="Remove Moderator" />

            <Box mb={10}>
                <PageHeader>
                    <PageHeader.Title>Moderator Accounts</PageHeader.Title>
                    <PageHeader.Description>
                        Use the search bar above to find a moderator account by name, email, or phone number.
                    </PageHeader.Description>
                </PageHeader>
            </Box>

            <Box maxW="800px" mx="auto">
                <VStack spacing={6} align="stretch">
                    {filteredModerators.length > 0 ? (
                        filteredModerators.map((mod) => (
                            <Card
                                key={mod.id}
                                borderRadius="md"
                                boxShadow="xl"
                                _hover={{
                                    boxShadow: "2xl",
                                    transform: "scale(1.02)",
                                    cursor: "pointer",
                                }}
                                transition="all 0.3s ease"
                            >
                                <CardBody>
                                    <HStack
                                        spacing={6}
                                        justifyContent="space-between"
                                        align="center"
                                    >
                                        <HStack spacing={4}>
                                            <Avatar
                                                name={mod.name}
                                                src={
                                                    mod.profileImage?.startsWith("http")
                                                        ? mod.profileImage
                                                        : `data:image/jpeg;base64,${mod.profileImage}`
                                                }
                                                boxSize="80px"
                                            />
                                            <Box>
                                                <Text fontWeight="bold" fontSize="lg">
                                                    {mod.name}
                                                </Text>
                                                <Text fontSize="sm" color="gray.500">
                                                    {mod.email}
                                                </Text>
                                                <Text fontSize="sm" color="gray.500">
                                                    {mod.phoneNumber}
                                                </Text>
                                            </Box>
                                        </HStack>

                                        <Tooltip label="Remove Moderator" aria-label="Remove Moderator Tooltip">
                                            <IconButton
                                                icon={<FaTrashAlt />}
                                                aria-label="Remove Moderator"
                                                colorScheme="red"
                                                size="lg"
                                                onClick={() => handleRemove(mod?.moderatorId)}
                                            />
                                        </Tooltip>
                                    </HStack>
                                </CardBody>
                            </Card>
                        ))
                    ) : (
                        <Text>No moderators found.</Text>
                    )}
                </VStack>
            </Box>
        </>
    );
}

export default withAuth(RemoveModerator, ['admin']);
