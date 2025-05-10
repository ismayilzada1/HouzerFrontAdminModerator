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
const MapDisplayer = dynamic(() => import("../../components/MapDisplayer"), { ssr: false });
import {acceptAnnouncement, ignoreReportedAnnouncement, rejectAnnouncement} from "/services/listingService";

interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    announcement: any;
    onSubmit: (action: "ignore" | "reject", reason?: string) => void;
}

const ReportedAnnouncementReviewModal: React.FC<ReviewModalProps> = ({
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

    const handleIgnore = async () => {
        if (announcement?.announcementId) {
            const response = await ignoreReportedAnnouncement(announcement.announcementId);
            if (response.success) {
                onSubmit("ignore");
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
            <Modal isOpen={isOpen} onClose={handleClose} isCentered size="xl" scrollBehavior="inside">
                <ModalOverlay />
                <ModalContent maxW="900px" p="2rem">
                    <ModalHeader textAlign="center" fontSize="2xl" fontWeight="bold">
                        Review Reported Announcement
                    </ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <Stack spacing={4}>
                            <Text><strong>Description:</strong> {announcement.description}</Text>
                            <Text><strong>City:</strong> {announcement.city}</Text>
                            <Text><strong>Town:</strong> {announcement.town}</Text>
                            <Text><strong>Street:</strong> {announcement.street}</Text>
                            <Text><strong>Price:</strong> {announcement.price} {announcement.currency}</Text>
                            <Text><strong>Area:</strong> {announcement.area} m²</Text>
                            <Text><strong>Rooms:</strong> {announcement.rooms}</Text>
                            <Text><strong>Floor:</strong> {announcement.floor}</Text>
                            <Text><strong>Total Floors:</strong> {announcement.floors}</Text>
                            <Text><strong>Refurbished:</strong> {announcement.isRefurbished ? "Yes" : "No"}</Text>
                            <Text><strong>Deed Available:</strong> {announcement.isDeed ? "Yes" : "No"}</Text>
                            <Text><strong>Premium:</strong> {announcement.isPremium ? "Yes" : "No"}</Text>
                            <Text><strong>Rental:</strong> {announcement.isRental ? "Yes" : "No"}</Text>
                            <Text><strong>Announcement Type:</strong> {announcement.announcementType}</Text>
                            <Text><strong>Created At:</strong> {new Date(announcement.createdAt).toLocaleString()}</Text>
                            <Text><strong>Updated At:</strong> {new Date(announcement.updatedAt).toLocaleString()}</Text>

                            {announcement.video && (
                                <Box mt={6}>
                                    <Text fontSize="lg" fontWeight="bold" mb={2}>
                                        Video:
                                    </Text>
                                    <Box
                                        as="video"
                                        controls
                                        src={announcement.video}
                                        width="100%"
                                        maxH="500px"
                                        borderRadius="md"
                                        boxShadow="md"
                                    />
                                </Box>
                            )}

                            <Box>
                                <Text fontWeight="bold">Payment Options:</Text>
                                <Flex wrap="wrap" gap={3}>
                                    {announcement.paymentOptions &&
                                        (() => {
                                            const opts = JSON.parse(announcement.paymentOptions);
                                            return (
                                                <>
                                                    {opts.cash && <Tag colorScheme="green"><TagLabel>Cash</TagLabel></Tag>}
                                                    {opts.mortgage && <Tag colorScheme="blue"><TagLabel>Mortgage</TagLabel></Tag>}
                                                    {opts.installments && <Tag colorScheme="yellow"><TagLabel>Installments</TagLabel></Tag>}
                                                </>
                                            );
                                        })()}
                                </Flex>
                            </Box>

                            <Box>
                                <Text fontWeight="bold">Images:</Text>
                                <Grid templateColumns="repeat(auto-fill, minmax(150px, 1fr))" gap={4}>
                                    {announcement.images &&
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

                            {/* Main Image */}
                            <Box mt={4} textAlign="center">
                                <Text fontWeight="bold">Main Image:</Text>
                                <Image
                                    src={announcement.mainImage}
                                    alt="Main property"
                                    maxW="400px"
                                    m="0 auto"
                                    borderRadius="md"
                                    boxShadow="lg"
                                    _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
                                    cursor="pointer"
                                    onClick={() => handleImageClick(announcement.mainImage)}
                                />
                            </Box>

                            {announcement.isComplaint && (
                                <Box
                                    p={4}
                                    borderWidth={2}
                                    borderColor="red.500"
                                    borderRadius="md"
                                    bg="red.50"
                                >
                                    <Text fontSize="lg" fontWeight="bold" color="red.600" mb={2}>
                                        ⚠️ Complaint Description:
                                    </Text>
                                    <Text fontSize="md" color="red.800">
                                        {announcement.isComplaintDescription}
                                    </Text>
                                </Box>
                            )}


                            {/*{announcement.latitude && announcement.longitude && (*/}
                            {/*    <Box mt={4}>*/}
                            {/*        <Text fontWeight="bold" mb={2}>Location Map:</Text>*/}
                                    {/*<MapDisplayer*/}
                                    {/*    latitude={announcement.latitude}*/}
                                    {/*    longitude={announcement.longitude}*/}
                                    {/*/>*/}
                                {/*</Box>*/}
                            {/*)}*/}

                            {mode === "rejecting" && (
                                <Box>
                                    <Text fontWeight="bold" mb={1}>Reason for rejection:</Text>
                                <Textarea
                                    placeholder="Please enter reason for rejection the announcement"
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    mt={4}
                                />
                                </Box>

                            )}
                        </Stack>
                    </ModalBody>

                    <ModalFooter justifyContent="center">
                        <Button onClick={handleClose} variant="outline" colorScheme="gray" mr={3} w="150px">
                            Cancel
                        </Button>
                        {mode === "rejecting" ? (
                            <Button colorScheme="red" onClick={handleReject} leftIcon={<TbX />} w="150px">
                                Reject
                            </Button>
                        ) : (
                            <>
                                <Button colorScheme="green" onClick={handleIgnore} leftIcon={<TbCheck />} w="150px">
                                    Ignore
                                </Button>
                                <Button colorScheme="red" onClick={handleReject} leftIcon={<TbX />} ml={4} w="150px">
                                    Reject
                                </Button>
                            </>
                        )}
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Fullscreen Image Preview */}
            {selectedImage && (
                <Modal isOpen={isImageOpen} onClose={handleImageClose} isCentered size="full">
                    <ModalOverlay />
                    <ModalContent background="transparent" boxShadow="none" maxW="90vw" maxH="90vh">
                        <ModalCloseButton color="white" zIndex={1} />
                        <ModalBody
                            p={0}
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            cursor="pointer"
                            onClick={handleImageClose}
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

export default ReportedAnnouncementReviewModal;
