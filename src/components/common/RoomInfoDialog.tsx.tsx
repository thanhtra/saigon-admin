'use client';

import { RentalAmenityOptions } from '@/common/const';
import { formatVnd, resolveUploadUrl } from '@/common/service';
import { Booking, Room } from '@/types';
import {
    DoorFront,
    Groups,
    Home,
    Payments,
    SquareFoot,
} from '@mui/icons-material';
import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Stack,
    Typography,
} from '@mui/material';
import * as React from 'react';


interface RoomInfoDialogProps {
    open: boolean;
    onClose: () => void;
    room: Room | null;
    customerPhone: string;
    booking: Booking | null;
}

export default function RoomInfoDialog({
    open,
    onClose,
    room,
    customerPhone,
    booking
}: RoomInfoDialogProps) {

    const [copied, setCopied] = React.useState(false);

    if (!open || !room) return null;

    const images = room.uploads?.filter(
        (u) => u.file_type === 'image',
    );


    const handleCopyMessageCTVNguon = async () => {
        if (!room?.slug) return;

        const url = `Em hỏi lại chủ nhà xem căn này còn trống không rồi báo cho anh biết nha  
https://tratimnha.com/nha-o-cho-thue/${room.slug}`;

        try {
            await navigator.clipboard.writeText(url);

            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Copy failed', err);
        }
    };

    const handleCopyMessage = async () => {
        if (!room?.slug) return;

        const url = `Anh/chị cho em hỏi căn này còn trống không ạ? 
https://tratimnha.com/nha-o-cho-thue/${room.slug}`;

        try {
            await navigator.clipboard.writeText(url);

            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Copy failed', err);
        }
    };

    const handleCopyLink = async () => {
        if (!room?.slug) return;

        const url = `https://tratimnha.com/nha-o-cho-thue/${room.slug}`;

        try {
            await navigator.clipboard.writeText(url);

            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Copy failed', err);
        }
    };

    const handleOpenZalo = () => {
        const zl = `https://zalo.me/${room?.rental?.collaborator?.user?.zalo || room?.rental?.collaborator?.user?.phone}`
        window.open(zl, '_blank', 'noopener,noreferrer');
    };

    const handleOpenZaloCTV = () => {
        if (!booking?.referrer_phone) return;
        const zl = `https://zalo.me/${booking?.referrer_phone}`
        window.open(zl, '_blank', 'noopener,noreferrer');
    };

    const handleOpenZaloCTVNguon = () => {
        const phone = room?.ctv_collaborator?.user?.phone;
        if (!phone) return;
        const zl = `https://zalo.me/${phone}`
        window.open(zl, '_blank', 'noopener,noreferrer');
    };

    const handleOpenZaloCustomerPhone = () => {
        if (!customerPhone) return;

        const zl = `https://zalo.me/${customerPhone}`
        window.open(zl, '_blank', 'noopener,noreferrer');
    };



    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle fontWeight={500}>
                {room.title}
                <Typography variant="body2" color="text.secondary">
                    Mã phòng: {room.room_code}
                </Typography>
            </DialogTitle>

            <DialogContent dividers>
                <Stack spacing={3}>
                    {/* ===== COMPACT INFO BAR ===== */}
                    <Box
                        display="flex"
                        flexWrap="wrap"
                        gap={2}
                        color="text.secondary"
                        fontSize={13}
                    >
                        <InfoItem icon={<Home sx={{ fontSize: "12px" }} />} label={`Tầng ${room.floor ?? 'Trệt'}`} />
                        <InfoItem
                            icon={<DoorFront sx={{ fontSize: "12px" }} />}
                            label={`Phòng ${room.room_number ?? '-'}`}
                        />
                        <InfoItem
                            icon={<SquareFoot sx={{ fontSize: "12px" }} />}
                            label={`${room.area ?? '-'} m²`}
                        />
                        <InfoItem
                            icon={<Groups sx={{ fontSize: "12px" }} />}
                            label={`${room.max_people ?? '-'} người`}
                        />
                        <InfoItem
                            icon={<Payments sx={{ fontSize: "12px" }} />}
                            label={formatVnd(Number(room.price))}
                            strong
                        />
                    </Box>

                    {/* ===== ADDRESSES ===== */}
                    <Stack spacing={1}>
                        <Typography variant="body2" fontWeight={500}>
                            Địa chỉ
                        </Typography>

                        {/* Địa chỉ hiển thị */}
                        <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                Hiển thị:
                            </Typography>
                            <Typography variant="body2" color="text.secondary" flex={1}>
                                {room.rental?.address_detail_display ?? '-'}
                            </Typography>
                            <Button
                                size="small"
                                variant="outlined"
                                onClick={async () => {
                                    try {
                                        await navigator.clipboard.writeText(room.rental?.address_detail_display ?? '');
                                    } catch (err) {
                                        console.error('Copy failed', err);
                                    }
                                }}
                            >
                                Copy
                            </Button>
                        </Box>

                        {/* Địa chỉ thực tế */}
                        <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                Thực tế:
                            </Typography>
                            <Typography variant="body2" color="text.secondary" flex={1}>
                                {room.rental?.address_detail ?? '-'}
                            </Typography>
                            <Button
                                size="small"
                                variant="outlined"
                                onClick={async () => {
                                    try {
                                        await navigator.clipboard.writeText(room.rental?.address_detail ?? '');
                                    } catch (err) {
                                        console.error('Copy failed', err);
                                    }
                                }}
                            >
                                Copy
                            </Button>
                        </Box>
                    </Stack>

                    <Divider />

                    {/* ===== IMAGES ===== */}
                    {images?.length ? (
                        <Box
                            display="grid"
                            gridTemplateColumns="repeat(auto-fill, minmax(140px, 1fr))"
                            gap={1.5}
                        >
                            {images.map((img) => (
                                <Box
                                    key={img.id}
                                    component="img"
                                    src={resolveUploadUrl(img.file_path)}
                                    alt={room.title}
                                    sx={{
                                        width: '100%',
                                        height: 120,
                                        objectFit: 'cover',
                                        borderRadius: 1,
                                        border: '1px solid',
                                        borderColor: 'divider',
                                    }}
                                />
                            ))}
                        </Box>
                    ) : null}

                    {/* ===== DESCRIPTION ===== */}
                    {room.description && (
                        <Stack spacing={0.5}>
                            <Typography
                                variant="body2"
                                fontWeight={500}
                            >
                                Mô tả
                            </Typography>
                            <Typography dangerouslySetInnerHTML={{ __html: room.description }}>
                            </Typography>
                        </Stack>
                    )}

                    {/* ===== AMENITIES ===== */}
                    {room.amenities?.length ? (
                        <Stack spacing={1}>
                            <Typography
                                variant="body2"
                                fontWeight={500}
                            >
                                Tiện ích
                            </Typography>
                            <Box display="flex" flexWrap="wrap" gap={1}>
                                {room.amenities.map((item) => (
                                    <Chip
                                        key={item}
                                        label={RentalAmenityOptions[item]}
                                        size="small"
                                    />
                                ))}
                            </Box>
                        </Stack>
                    ) : null}
                </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2, flexWrap: 'wrap', gap: 1 }}>
                {/* Hàng 1 */}
                <Box sx={{ ml: 'auto', display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {
                        room?.ctv_collaborator?.user?.phone && <>
                            <Button variant="outlined" onClick={handleCopyMessageCTVNguon}>
                                TN CTV Nguồn
                            </Button>
                            <Button variant="outlined" onClick={handleOpenZaloCTVNguon}>
                                CTV Nguồn
                            </Button></>
                    }

                    {booking?.referrer_phone && <Button variant="outlined" onClick={handleOpenZaloCTV}>
                        CTV Khách
                    </Button>}
                </Box>

                {/* Hàng 2 */}
                <Box sx={{ ml: 'auto', display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>

                    <Button variant="outlined" onClick={handleCopyLink}>
                        Link
                    </Button>

                    <Button variant="outlined" onClick={handleOpenZaloCustomerPhone}>
                        Khách
                    </Button>

                    <Button variant="outlined" onClick={handleCopyMessage}>
                        TN chủ
                    </Button>
                    <Button variant="outlined" onClick={handleOpenZalo}>
                        Chủ nhà
                    </Button>

                    <Button variant="contained" onClick={onClose}>
                        Đóng
                    </Button>
                </Box>
            </DialogActions>
        </Dialog>
    );
}

/* =======================
 Sub component
======================= */
function InfoItem({
    icon,
    label,
    strong,
}: {
    icon: React.ReactNode;
    label: string;
    strong?: boolean;
}) {
    return (
        <Box display="flex" alignItems="center" gap={0.5}>
            {icon}
            <Typography
                fontSize={16}
                fontWeight={strong ? 600 : 400}
                color={strong ? 'primary' : 'inherit'}
            >
                {label}
            </Typography>
        </Box>
    );
}
