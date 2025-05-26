import React, { useEffect, useState } from "react";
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
    useColorModeValue,
} from "@chakra-ui/react";
import { TbCheck, TbX } from "react-icons/tb";
import dynamic from "next/dynamic";
const MapDisplayer = dynamic(() => import("../../components/MapDisplayer"), {
    ssr: false,
});
import {
    acceptAnnouncement,
    rejectAnnouncement,
} from "/services/listingService";

interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    announcement: {
        announcementId?: string;
        description?: string;
        city?: string;
        town?: string;
        street?: string;
        price?: number;
        currency?: string;
        area?: number;
        rooms?: number;
        floor?: number;
        isRefurbished?: boolean;
        isDeed?: boolean;
        announcementType?: string;
        paymentOptions?: string; // JSON string
        images?: string; // JSON string
        mainImage?: string;
    };
    onSubmit: (action: "accept" | "reject", reason?: string) => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({
                                                     isOpen,
                                                     onClose,
                                                     announcement,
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

    const bg = useColorModeValue("white", "gray.800");
    const textColor = useColorModeValue("gray.800", "gray.100");
    const subTextColor = useColorModeValue("gray.600", "gray.400");
    const dividerColor = useColorModeValue("gray.300", "gray.600");

    useEffect(() => {
        console.log(announcement);
    }, [announcement]);

    const handleAccept = async () => {
        if (announcement?.announcementId) {
            const response = await acceptAnnouncement(
                announcement.announcementId,
                "Announcement accepted successfully."
            );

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
            if (announcement?.announcementId) {
                const response = await rejectAnnouncement(
                    announcement.announcementId,
                    reason
                );

                if (response.success) {
                    onSubmit("reject", reason);
                    onClose();
                } else {
                    console.error(response.message);
                }
            }
        }
    };

    const handleClose = () => {
        onClose();
    };

    const handleImageClick = (url: string) => {
        setSelectedImage(url);
        openImageModal();
    };

    const handleImageClose = () => {
        closeImageModal();
        setSelectedImage(null);
    };

    return (
        <>
            <Modal
                isOpen={isOpen}
                onClose={handleClose}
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
                <ModalContent bg={bg} color={textColor} borderRadius="xl" maxW="900px" p="2rem">
                    <ModalHeader textAlign="center" fontSize="2xl" fontWeight="bold">
                        Review Announcement
                    </ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <Stack spacing={6}>
                            <Text fontSize="xl" fontWeight="semibold">
                                {announcement?.description || "No description available."}
                            </Text>

                            <Divider borderColor={dividerColor} />

                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Location:</strong> {announcement?.city}, {announcement?.town},{" "}
                                {announcement?.street}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Price:</strong> {announcement?.price} {announcement?.currency}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Area:</strong> {announcement?.area} m²
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Rooms:</strong> {announcement?.rooms}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Floor:</strong> {announcement?.floor}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Refurbished:</strong>{" "}
                                {announcement?.isRefurbished ? "Yes" : "No"}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Deed Available:</strong> {announcement?.isDeed ? "Yes" : "No"}
                            </Text>
                            <Text fontSize="md" fontWeight="medium" color={subTextColor}>
                                <strong>Type:</strong> {announcement?.announcementType}
                            </Text>

                            <Box>
                                <Text fontSize="lg" fontWeight="bold" mb={3}>
                                    Payment Options:
                                </Text>
                                <Flex wrap="wrap" gap={3}>
                                    {announcement?.paymentOptions &&
                                        (() => {
                                            const opts = JSON.parse(announcement.paymentOptions);
                                            return (
                                                <>
                                                    {opts.cash && (
                                                        <Tag size="md" colorScheme="green" borderRadius="full">
                                                            <TagLabel>Cash</TagLabel>
                                                        </Tag>
                                                    )}
                                                    {opts.mortgage && (
                                                        <Tag size="md" colorScheme="blue" borderRadius="full">
                                                            <TagLabel>Mortgage</TagLabel>
                                                        </Tag>
                                                    )}
                                                    {opts.installments && (
                                                        <Tag size="md" colorScheme="yellow" borderRadius="full">
                                                            <TagLabel>Installments</TagLabel>
                                                        </Tag>
                                                    )}
                                                </>
                                            );
                                        })()}
                                </Flex>
                            </Box>

                            <Box>
                                <Text fontSize="lg" fontWeight="bold" mb={3}>
                                    Images:
                                </Text>
                                <Grid templateColumns="repeat(auto-fill, minmax(150px, 1fr))" gap={4}>
                                    {announcement?.images &&
                                        JSON.parse(announcement.images).map((img: string, i: number) => (
                                            <Box key={i} overflow="hidden" borderRadius="md" boxShadow="md">
                                                <Image
                                                    src={img}
                                                    alt={`Image ${i + 1}`}
                                                    objectFit="cover"
                                                    borderRadius="md"
                                                    h="200px"
                                                    w="100%"
                                                    _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
                                                    cursor="pointer"
                                                    onClick={() => handleImageClick(img)}
                                                />
                                            </Box>
                                        ))}
                                </Grid>
                            </Box>

                            <Box mt={4} textAlign="center">
                                <Text fontSize="lg" fontWeight="bold" mb={2}>
                                    Main Image:
                                </Text>
                                <Image
                                    src={announcement?.mainImage}
                                    alt="Main property"
                                    maxW="400px"
                                    m="0 auto"
                                    borderRadius="md"
                                    boxShadow="lg"
                                    _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
                                    cursor="pointer"
                                    onClick={() => handleImageClick(announcement.mainImage!)}
                                />
                            </Box>

                            {/* Optional: Map placeholder */}
                            {/* <Box mt={4} textAlign="center">
                                <MapDisplayer latitude={40.45594165} longitude={48.45594165} />
                            </Box> */}

                            {mode === "rejecting" && (
                                <Textarea
                                    placeholder="Reason for rejection"
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    size="sm"
                                    mt={4}
                                    borderColor={dividerColor}
                                    bg={useColorModeValue("white", "gray.700")}
                                    color={textColor}
                                />
                            )}
                        </Stack>
                    </ModalBody>

                    <ModalFooter justifyContent="center">
                        <Button
                            onClick={handleClose}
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
                        <ModalCloseButton color="white" zIndex={1} onClick={handleImageClose} />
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

export default ReviewModal;
