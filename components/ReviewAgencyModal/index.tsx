import React, { useState } from "react";
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Button,
    Text,
    Stack,
    Textarea,
    Box,
    Image,
    Flex,
    Grid,
    Divider,
    Tag,
    TagLabel,
    useDisclosure,
} from "@chakra-ui/react";
import { TbCheck, TbX } from "react-icons/tb";
import dynamic from "next/dynamic";
import { acceptAgency, rejectAgency } from "../../services/agencyService";

const MapDisplayer = dynamic(
    () => import("../../components/MapDisplayer"),
    { ssr: false }
);

interface ReviewModalAgencyProps {
    isOpen: boolean;
    onClose: () => void;
    agency: {
        id: string;
        name: string;
        title?: string;
        address?: string;
        email?: string;
        phoneNumber?: string;
        profileImage: string;
        workingDay?: string;
        workingTime?: string;
        status: string;
        createdAt: string;
        updatedAt: string;
    };
    onSubmit: (action: "accept" | "reject", reason?: string) => void;
}

const ReviewModalAgency: React.FC<ReviewModalAgencyProps> = ({
                                                                 isOpen,
                                                                 onClose,
                                                                 agency,
                                                                 onSubmit,
                                                             }) => {
    const [mode, setMode] = useState<"idle" | "rejecting">("idle");
    const [reason, setReason] = useState("");
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const {
        isOpen: isImageOpen,
        onOpen: openImageModal,
        onClose: closeImageModal,
    } = useDisclosure();

    const handleAccept = async () => {
        console.log(agency);
        if (agency?.companyId) {
            const response = await acceptAgency(agency.companyId, "Agency accepted successfully.");

            if (response.success) {
                onSubmit("accept");
                onClose();
            } else {
                console.error(response.message);
            }
        }
    };

    const handleReject = async () => {
        if (mode === "idle") {
            setMode("rejecting");
        } else if (reason.trim()) {
            if (agency?.companyId) {
                const response = await rejectAgency(agency.companyId, reason);

                if (response.success) {
                    onSubmit("reject", reason);
                    onClose();
                } else {
                    console.error(response.message);
                }
            }
        }
    };

    const handleImageClick = (url: string) => {
        setSelectedImage(url);
        openImageModal();
    };

    // unified close + cleanup
    const handleImageClose = () => {
        closeImageModal();
        setSelectedImage(null);
    };

    return (
        <>
            <Modal
                isOpen={isOpen}
                onClose={onClose}
                isCentered
                size="xl"
                closeOnOverlayClick
                closeOnEsc
                motionPreset="scale"
                preserveScrollBarGap
                scrollBehavior="inside"
                trapFocus={false}
                blockScrollOnMount={false}
                unmountOnClose={true}
            >
                <ModalOverlay />
                <ModalContent borderRadius="xl" maxW="900px" p="2rem">
                    <ModalHeader textAlign="center" fontSize="2xl" fontWeight="bold">
                        Review Agency
                    </ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <Stack spacing={6}>
                            <Text fontSize="xl" fontWeight="semibold">
                                {agency?.title || "No Title available."}
                            </Text>

                            <Divider />

                            {/* Agency Details */}
                            <Text fontSize="md" fontWeight="medium" color="gray.600">
                                <strong>Address:</strong> {agency?.address || "N/A"}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color="gray.600">
                                <strong>Email:</strong> {agency?.email || "N/A"}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color="gray.600">
                                <strong>Phone Number:</strong> {agency?.phoneNumber || "N/A"}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color="gray.600">
                                <strong>Working Day:</strong> {agency?.workingDay || "N/A"}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color="gray.600">
                                <strong>Working Time:</strong> {agency?.workingTime || "N/A"}
                            </Text>

                            {/* Status */}
                            <Text fontSize="md" fontWeight="medium" color="gray.600">
                                <strong>Status:</strong> {agency?.status || "N/A"}
                            </Text>

                            {/* Image */}
                            <Box mt={4} textAlign="center">
                                <Text fontSize="lg" fontWeight="bold" mb={2}>
                                    Profile Image:
                                </Text>
                                <Image
                                    src={agency?.profileImage}
                                    alt="Agency Profile"
                                    maxW="300px"
                                    m="0 auto"
                                    borderRadius="md"
                                    boxShadow="lg"
                                    _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
                                    cursor="pointer"
                                    onClick={() => handleImageClick(agency?.profileImage)}
                                />
                            </Box>

                            {/* Reason for rejection */}
                            {mode === "rejecting" && (
                                <Textarea
                                    placeholder="Reason for rejection"
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    size="sm"
                                    mt={4}
                                    borderColor="gray.300"
                                />
                            )}
                        </Stack>
                    </ModalBody>

                    <ModalFooter justifyContent="center">
                        <Button
                            onClick={onClose}
                            colorScheme="gray"
                            variant="outline"
                            size="lg"
                            mr={3}
                            w="150px"
                        >
                            Cancel
                        </Button>

                        {mode === "rejecting" ? (
                            <Button
                                colorScheme="red"
                                onClick={handleReject}
                                size="lg"
                                leftIcon={<TbX />}
                                w="150px"
                            >
                                Reject
                            </Button>
                        ) : (
                            <>
                                <Button
                                    colorScheme="green"
                                    onClick={handleAccept}
                                    size="lg"
                                    leftIcon={<TbCheck />}
                                    w="150px"
                                >
                                    Accept
                                </Button>
                                <Button
                                    colorScheme="red"
                                    onClick={handleReject}
                                    size="lg"
                                    leftIcon={<TbX />}
                                    ml={4}
                                    w="150px"
                                >
                                    Reject
                                </Button>
                            </>
                        )}
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Image Modal */}
            {selectedImage && (
                <Modal
                    isOpen={isImageOpen}
                    onClose={handleImageClose}
                    isCentered
                    size="full"
                    closeOnOverlayClick
                    closeOnEsc
                >
                    <ModalOverlay onClick={handleImageClose} />

                    <ModalContent
                        background="transparent"
                        boxShadow="none"
                        maxW="90vw"
                        maxH="90vh"
                    >
                        <ModalCloseButton
                            color="white"
                            zIndex={1}
                            onClick={handleImageClose}
                        />
                        <ModalBody
                            p={0}
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            onClick={handleImageClose}
                            cursor="pointer"
                        >
                            <Image
                                src={selectedImage}
                                alt="Selected"
                                objectFit="contain"
                                maxW="100%"
                                maxH="100%"
                            />
                        </ModalBody>
                    </ModalContent>
                </Modal>
            )}
        </>
    );
};

export default ReviewModalAgency;
